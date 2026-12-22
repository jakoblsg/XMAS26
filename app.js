var Jf=Object.defineProperty;var Wi=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var $f=(i,t)=>{for(var e in t)Jf(i,e,{get:t[e],enumerable:!0})};function Kf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=Ds("canvas");return i.style.display="block",i}function $c(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Md(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Md(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wn(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Wt(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Kc(i,t){return(i%t+t)%t}function tp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ep(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function np(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function ip(i,t=1){return t-Math.abs(Kc(i,t*2)-t)}function sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ap(i,t){return i+Math.random()*(t-i)}function lp(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(Qh=i);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hp(i){return i*xr}function up(i){return i*Qi}function dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*m,a*u,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function mp(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Lp(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Io),i.getVertexAttribute("position",l,Lo),i.getVertexAttribute("position",c,Do);let u=Lp(i,t,e,n,Io,Lo,Do,mu);if(u){let h=new z;wr.getBarycoord(mu,Io,Lo,Do,h),s&&(i.getVertexAttribute("uv",a,No),i.getVertexAttribute("uv",l,Uo),i.getVertexAttribute("uv",c,Fo),u.uv=new gt().addScaledVector(No,h.x).addScaledVector(Uo,h.y).addScaledVector(Fo,h.z)),r&&(i.getVertexAttribute("uv1",a,No),i.getVertexAttribute("uv1",l,Uo),i.getVertexAttribute("uv1",c,Fo),u.uv1=new gt().addScaledVector(No,h.x).addScaledVector(Uo,h.y).addScaledVector(Fo,h.z)),o&&(i.getVertexAttribute("normal",a,du),i.getVertexAttribute("normal",l,fu),i.getVertexAttribute("normal",c,pu),u.normal=new z().addScaledVector(du,h.x).addScaledVector(fu,h.y).addScaledVector(pu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};wr.getNormal(Io,Lo,Do,d.normal),u.face=d,u.barycoord=h}return u}function wu(i,t,e,n,s,r,o){let a=xc.distanceSqToPoint(i);if(a<e){let l=new z;xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function jc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fp(i,t){let e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function Bp(i,t){return i*i*t}function _r(i,t,e,n){return Fp(i,t)+Op(i,e)+Bp(i,n)}function zp(i,t){let e=1-i;return e*e*e*t}function Hp(i,t){let e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function Gp(i,t){return i*i*i*t}function yr(i,t,e,n,s){return zp(i,t)+Hp(i,e)+kp(i,n)+Gp(i,s)}function Vp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ad(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let d=e;d<s;d+=e){let m=i[d],p=i[d+1];m<a&&(a=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Fr(r,o,e,a,l,c,0),o}function Ad(i,t,e,n,s){let r;if(s===rm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cu(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Br(r),r=r.next),r}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xp(i,n,s,r):Wp(i)){t.push(l.i,i.i,c.i),Br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qp(ji(i),t),Fr(i,t,e,n,s,r,2)):o===2&&Yp(i,t,e,n,s,r):Fr(ji(i),t,e,n,s,r,1);break}}}function Wp(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=m&&gr(s,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,m=Math.min(a,l,c),p=Math.min(u,h,d),_=Math.max(a,l,c),x=Math.max(u,h,d),f=_c(m,p,t,e,n),v=_c(_,x,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=f&&y&&y.z<=v;){if(w.x>=m&&w.x<=_&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&gr(a,u,l,h,c,d,w.x,w.y)&&Pe(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=m&&y.x<=_&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&gr(a,u,l,h,c,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=f;){if(w.x>=m&&w.x<=_&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&gr(a,u,l,h,c,d,w.x,w.y)&&Pe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=_&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&gr(a,u,l,h,c,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&Cd(n,e,e.next,s)&&Or(n,s)&&Or(s,n)&&(t.push(n.i,e.i,s.i),Br(e),Br(e.next),e=i=s),e=e.next}while(e!==i);return ji(e)}function Yp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nm(o,a)){let l=Pd(o,a);o=ji(o,o.next),l=ji(l,l.next),Fr(o,t,e,n,s,r,0),Fr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ad(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(em(c))}s.sort(Jp);for(let r=0;r<s.length;r++)e=$p(s[r],e);return e}function Jp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $p(i,t){let e=Kp(i,t);if(!e)return t;let n=Pd(e,i);return ji(n,n.next),ji(e,e.next)}function Kp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Or(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Qp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Qp(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function jp(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rd(i,t,e,n,s,r,o,a)}function nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!im(i,t)&&(Or(i,t)&&Or(t,i)&&sm(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Gs(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){let s=qo(Pe(i,t,e)),r=qo(Pe(i,t,n)),o=qo(Pe(e,n,i)),a=qo(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Xo(i,e,t)||r===0&&Xo(i,n,t)||o===0&&Xo(e,i,n)||a===0&&Xo(e,t,n))}function Xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qo(i){return i>0?1:i<0?-1:0}function im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Or(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){let e=yc(i.i,i.x,i.y),n=yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function am(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ld(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Uu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function ih(i,t,e,n){let s=Mm(n);switch(e){case Xc:return i*t;case Oa:return i*t/s.components*s.byteLength;case Ba:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case za:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Ha:return i*t*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Xa:case qa:case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Qr:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jr:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case un:case kc:return{byteLength:1,components:1};case Js:case Gc:case Ke:return{byteLength:2,components:1};case Ua:case Fa:return{byteLength:2,components:4};case yn:case Na:case rn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Hu,Tc,ku,es,Gu,Ys,Ni,$e,Ne,ns,Zs,hn,Ac,Rc,Vu,is,Wu,Xu,qu,Yu,Zu,Ju,$u,Ku,Cc,Pc,Qu,ju,td,ed,nd,id,sd,rd,od,ta,ea,na,Is,ia,sa,ra,oa,Ic,ad,ld,Rn,Lc,Dc,Nc,Uc,Fc,Oc,Bc,dc,cd,zc,ci,Ui,qr,Yr,Mi,cn,aa,Ie,Da,Hc,Je,hd,Gn,un,kc,Gc,Js,Na,yn,rn,Ke,Ua,Fa,ss,Vc,Wc,Xc,qc,Cn,Jn,jn,Oa,Ba,Fi,za,Ha,Zr,Jr,$r,Kr,ka,Ga,Va,Wa,Xa,qa,Ya,Za,Ja,Qr,$a,Ka,Qa,ja,tl,el,nl,il,sl,rl,ol,al,ll,cl,hl,ul,dl,fl,pl,ml,jr,gl,Mr,la,Ko,fc,pc,mc,gc,ud,xl,dd,hi,ze,Ki,Sr,xe,Qo,fd,pd,md,gd,Yc,xd,vd,Zc,Jc,_d,to,En,Ls,Qf,Kh,Ns,bd,$n,en,Qh,xr,Qi,Mn,gt,qe,z,zl,jh,Kt,Hl,tu,eu,le,ms,ca,gp,Us,xp,Gl,sn,ce,ha,Ue,br,ua,qt,gs,Ln,vp,_p,xi,yo,gn,nu,iu,Tn,Er,yp,su,xs,ni,Mo,lr,Mp,Sp,ru,ou,au,lu,bp,vs,Vl,Wl,Xl,Ge,ke,Ep,Fs,Td,Dn,Xi,Ut,nn,Si,Nn,ii,Yl,si,_s,ys,cu,Zl,Jl,$l,Kl,Ql,jl,wr,On,ri,Un,So,Ms,Ss,bs,vi,_i,qi,cr,bo,Eo,Yi,wp,Be,wo,Tp,oe,Os,Bs,Me,Ap,hr,ec,Bn,Rp,bn,nc,Es,xn,ur,Yn,To,Ao,ve,ic,Cp,Pp,Fn,Ip,li,oi,sc,Ro,Co,zs,An,hu,Zi,Po,uu,Io,Lo,Do,du,fu,pu,No,Uo,Fo,rc,Oo,mu,Bo,Nt,dr,gu,xu,vu,fr,Ho,oc,_u,ac,Tr,Hs,bi,yu,Dp,Ar,Ei,ws,Mu,ko,Su,Np,pr,mr,wi,Ji,Up,Go,Ti,bu,da,fa,Eu,xc,Vo,Wo,Kn,Rr,zn,Hn,Cr,Pr,Ye,Ir,kn,vn,ks,pa,Tu,Au,lc,cc,hc,ma,Lr,ga,Dr,xa,Nr,va,Ur,vc,_a,Ai,Ri,Mc,$i,zr,om,De,Qn,Id,cm,hm,me,Vs,Fe,ln,ya,Ma,Ci,Sa,ba,Ea,wa,_n,Pi,Ta,Aa,Ra,Hr,Ii,Ca,jo,Pa,Dd,Ws,As,Ia,kr,ts,Gr,uc,Fu,Ou,Vr,Zo,Jo,Zn,Wr,yi,Bu,zu,Ze,Sc,Xs,bc,Li,qs,Xr,Rs,Cs,Di,La,eh,fm,nh,pm,mm,gm,xm,vm,_m,ym,$o,Ec,Ce,O_,wc,sh=Wi(()=>{Hu=0,Tc=1,ku=2,es=1,Gu=2,Ys=3,Ni=0,$e=1,Ne=2,ns=0,Zs=1,hn=2,Ac=3,Rc=4,Vu=5,is=100,Wu=101,Xu=102,qu=103,Yu=104,Zu=200,Ju=201,$u=202,Ku=203,Cc=204,Pc=205,Qu=206,ju=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,ta=0,ea=1,na=2,Is=3,ia=4,sa=5,ra=6,oa=7,Ic=0,ad=1,ld=2,Rn=0,Lc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7,dc="attached",cd="detached",zc=300,ci=301,Ui=302,qr=303,Yr=304,Mi=1e3,cn=1001,aa=1002,Ie=1003,Da=1004,Hc=1005,Je=1006,hd=1007,Gn=1008,un=1009,kc=1010,Gc=1011,Js=1012,Na=1013,yn=1014,rn=1015,Ke=1016,Ua=1017,Fa=1018,ss=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,Cn=1023,Jn=1026,jn=1027,Oa=1028,Ba=1029,Fi=1030,za=1031,Ha=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,ka=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,Za=37488,Ja=37489,Qr=37490,$a=37491,Ka=37808,Qa=37809,ja=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,jr=36285,gl=36286,Mr=2300,la=2301,Ko=2302,fc=2303,pc=2400,mc=2401,gc=2402,ud=3200,xl=0,dd=1,hi="",ze="srgb",Ki="srgb-linear",Sr="linear",xe="srgb",Qo=7680,fd=519,pd=512,md=513,gd=514,Yc=515,xd=516,vd=517,Zc=518,Jc=519,_d=35044,to="300 es",En=2e3,Ls=2001;Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);Kh={},Ns=null;bd={[ta]:ta,[na]:ra,[ia]:ia,[Is]:sa,[ea]:ea,[ra]:na,[oa]:oa,[sa]:Is},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,xr=Math.PI/180,Qi=180/Math.PI;Mn={DEG2RAD:xr,RAD2DEG:Qi,generateUUID:Oi,clamp:ie,euclideanModulo:Kc,mapLinear:tp,inverseLerp:ep,lerp:vr,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:op,randFloat:ap,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:dp,ceilPowerOfTwo:fp,floorPowerOfTwo:eo,setQuaternionFromProperEuler:pp,normalize:wd,denormalize:Ed},gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==m||u!==p){let x=l*d+c*m+u*p+h*_;x<0&&(d=-d,m=-m,p=-p,_=-_,x=-x);let f=1-a;if(x<.9995){let v=Math.acos(x),w=Math.sin(v);f=Math.sin(f*v)/w,a=Math.sin(a*v)/w,l=l*f+d*a,c=c*f+m*a,u=u*f+p*a,h=h*f+_*a}else{l=l*f+d*a,c=c*f+m*a,u=u*f+p*a,h=h*f+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*m-c*d,t[e+1]=l*p+u*d+c*h-a*m,t[e+2]=c*p+u*m+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*p,this._y=c*m*h-d*u*p,this._z=c*u*p+d*m*h,this._w=c*u*h-d*m*p;break;case"YXZ":this._x=d*u*h+c*m*p,this._y=c*m*h-d*u*p,this._z=c*u*p-d*m*h,this._w=c*u*h+d*m*p;break;case"ZXY":this._x=d*u*h-c*m*p,this._y=c*m*h+d*u*p,this._z=c*u*p+d*m*h,this._w=c*u*h-d*m*p;break;case"ZYX":this._x=d*u*h-c*m*p,this._y=c*m*h+d*u*p,this._z=c*u*p-d*m*h,this._w=c*u*h+d*m*p;break;case"YZX":this._x=d*u*h+c*m*p,this._y=c*m*h+d*u*p,this._z=c*u*p-d*m*h,this._w=c*u*h-d*m*p;break;case"XZY":this._x=d*u*h-c*m*p,this._y=c*m*h-d*u*p,this._z=c*u*p+d*m*h,this._w=c*u*h+d*m*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new z,jh=new qe,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],p=n[8],_=s[0],x=s[3],f=s[6],v=s[1],w=s[4],y=s[7],T=s[2],M=s[5],g=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*x+a*w+l*M,r[6]=o*f+a*y+l*g,r[1]=c*_+u*v+h*T,r[4]=c*x+u*w+h*M,r[7]=c*f+u*y+h*g,r[2]=d*_+m*v+p*T,r[5]=d*x+m*w+p*M,r[8]=d*f+m*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,p=e*h+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Kt,tu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le=mp();ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Ds("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kl(s[o].image)):r.push(kl(s[o]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};xp=0,Gl=new z,sn=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cn,s=cn,r=Je,o=Gn,a=Cn,l=un,c=i.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Oi(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=zc;sn.DEFAULT_ANISOTROPY=1;ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],p=l[9],_=l[2],x=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+x)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(m+1)/2,T=(f+1)/2,M=(u+d)/4,g=(h+_)/4,b=(p+x)/4;return w>y&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=g/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ua=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},qt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,m,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,m,p,_,x)}set(t,e,n,s,r,o,a,l,c,u,h,d,m,p,_,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=p,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,p=c*u,_=c*h;e[0]=d+_*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,p=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=p*c-m,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+p,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,m=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,_p)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),xi.crossVectors(n,gn),xi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),xi.crossVectors(n,gn)),xi.normalize(),yo.crossVectors(gn,xi),s[0]=xi.x,s[4]=yo.x,s[8]=gn.x,s[1]=xi.y,s[5]=yo.y,s[9]=gn.y,s[2]=xi.z,s[6]=yo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],p=n[2],_=n[6],x=n[10],f=n[14],v=n[3],w=n[7],y=n[11],T=n[15],M=s[0],g=s[4],b=s[8],I=s[12],A=s[1],D=s[5],F=s[9],N=s[13],G=s[2],J=s[6],nt=s[10],Y=s[14],st=s[3],j=s[7],rt=s[11],xt=s[15];return r[0]=o*M+a*A+l*G+c*st,r[4]=o*g+a*D+l*J+c*j,r[8]=o*b+a*F+l*nt+c*rt,r[12]=o*I+a*N+l*Y+c*xt,r[1]=u*M+h*A+d*G+m*st,r[5]=u*g+h*D+d*J+m*j,r[9]=u*b+h*F+d*nt+m*rt,r[13]=u*I+h*N+d*Y+m*xt,r[2]=p*M+_*A+x*G+f*st,r[6]=p*g+_*D+x*J+f*j,r[10]=p*b+_*F+x*nt+f*rt,r[14]=p*I+_*N+x*Y+f*xt,r[3]=v*M+w*A+y*G+T*st,r[7]=v*g+w*D+y*J+T*j,r[11]=v*b+w*F+y*nt+T*rt,r[15]=v*I+w*N+y*Y+T*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],p=t[3],_=t[7],x=t[11],f=t[15],v=l*m-c*d,w=a*m-c*h,y=a*d-l*h,T=o*m-c*u,M=o*d-l*u,g=o*h-a*u;return e*(_*v-x*w+f*y)-n*(p*v-x*T+f*M)+s*(p*w-_*T+f*g)-r*(p*y-_*M+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],p=t[12],_=t[13],x=t[14],f=t[15],v=e*a-n*o,w=e*l-s*o,y=e*c-r*o,T=n*l-s*a,M=n*c-r*a,g=s*c-r*l,b=u*_-h*p,I=u*x-d*p,A=u*f-m*p,D=h*x-d*_,F=h*f-m*_,N=d*f-m*x,G=v*N-w*F+y*D+T*A-M*I+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/G;return t[0]=(a*N-l*F+c*D)*J,t[1]=(s*F-n*N-r*D)*J,t[2]=(_*g-x*M+f*T)*J,t[3]=(d*M-h*g-m*T)*J,t[4]=(l*A-o*N-c*I)*J,t[5]=(e*N-s*A+r*I)*J,t[6]=(x*y-p*g-f*w)*J,t[7]=(u*g-d*y+m*w)*J,t[8]=(o*F-a*A+c*b)*J,t[9]=(n*A-e*F-r*b)*J,t[10]=(p*M-_*y+f*v)*J,t[11]=(h*y-u*M-m*v)*J,t[12]=(a*I-o*D-l*b)*J,t[13]=(e*D-n*I+s*b)*J,t[14]=(_*w-p*T-x*v)*J,t[15]=(u*T-h*w+d*v)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,p=r*h,_=o*u,x=o*h,f=a*h,v=l*c,w=l*u,y=l*h,T=n.x,M=n.y,g=n.z;return s[0]=(1-(_+f))*T,s[1]=(m+y)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(m-y)*M,s[5]=(1-(d+f))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(p+w)*g,s[9]=(x-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let c=1/o,u=1/a,h=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===En)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===En)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ls)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new z,Ln=new qt,vp=new z(0,0,0),_p=new z(1,1,1),xi=new z,yo=new z,gn=new z,nu=new qt,iu=new qe,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,su=new z,xs=new qe,ni=new qt,Mo=new z,lr=new z,Mp=new z,Sp=new qe,ru=new z(1,0,0),ou=new z(0,1,0),au=new z(0,0,1),lu={type:"added"},bp={type:"removed"},vs={type:"childadded",child:null},Vl={type:"childremoved",child:null},Wl=!0,Xl=!0,Ge=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Tn,n=new qe,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(lr,Mo,this.up):ni.lookAt(Mo,lr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ni),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),vs.child=t,this.dispatchEvent(vs),vs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=t}};Ge.DEFAULT_UP=new z(0,1,0);ke=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),f=this._getHandJoint(c,_);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Kc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ql(o,r,t+1/3),this.g=ql(o,r,t),this.b=ql(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return le.workingToColorSpace(nn.copy(this),t),Math.round(ie(nn.r*255,0,255))*65536+Math.round(ie(nn.g*255,0,255))*256+Math.round(ie(nn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ze){le.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Xi),Dn.s===0&&(Dn.h=Xi.h),Xi.s===0&&(Xi.h=Dn.h);let n=vr(Dn.h,Xi.h,e),s=vr(Dn.s,Xi.s,e),r=vr(Dn.l,Xi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ut;Ut.NAMES=Td;Si=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new z,ii=new z,Yl=new z,si=new z,_s=new z,ys=new z,cu=new z,Zl=new z,Jl=new z,$l=new z,Kl=new ce,Ql=new ce,jl=new ce,wr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ii.subVectors(n,e),Yl.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ii),l=Nn.dot(Yl),c=ii.dot(ii),u=ii.dot(Yl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kl.setScalar(0),Ql.setScalar(0),jl.setScalar(0),Kl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(Ql,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ii.subVectors(t,e),Nn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Nn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),ys.subVectors(r,n),Zl.subVectors(t,n);let l=_s.dot(Zl),c=ys.dot(Zl);if(l<=0&&c<=0)return e.copy(n);Jl.subVectors(t,s);let u=_s.dot(Jl),h=ys.dot(Jl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(_s,o);$l.subVectors(t,r);let m=_s.dot($l),p=ys.dot($l);if(p>=0&&m<=p)return e.copy(r);let _=m*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ys,a);let x=u*p-m*h;if(x<=0&&h-u>=0&&m-p>=0)return cu.subVectors(r,s),a=(h-u)/(h-u+(m-p)),e.copy(s).addScaledVector(cu,a);let f=1/(x+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),bo.subVectors(this.max,cr),Ms.subVectors(t.a,cr),Ss.subVectors(t.b,cr),bs.subVectors(t.c,cr),!tc(wp,Ms,Ss,bs,bo)))return!1;vi.subVectors(Ss,Ms),_i.subVectors(bs,Ss),qi.subVectors(Ms,bs);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-qi.z,qi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,qi.z,0,-qi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-qi.y,qi.x,0];return tc(e,Ms,Ss,bs,bo)?(Eo.crossVectors(vi,_i),e=[Eo.x,Eo.y,Eo.z],tc(e,Ms,Ss,bs,bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,So=new On,Ms=new z,Ss=new z,bs=new z,vi=new z,_i=new z,qi=new z,cr=new z,bo=new z,Eo=new z,Yi=new z,wp=[1,0,0,0,1,0,0,0,1];Be=new z,wo=new gt,Tp=0,oe=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_d,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}},Os=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Bs=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Me=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=new On,hr=new z,ec=new z,Bn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(ec)),this.expandByPoint(hr.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,bn=new qt,nc=new Ge,Es=new z,xn=new On,ur=new On,Yn=new z,To=new z,Ao=new z,ve=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kf(t)?Bs:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,xn.min),Ao.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(To.addVectors(xn.min,ur.min),Ao.addVectors(xn.max,ur.max),xn.expandByPoint(To),xn.expandByPoint(Ao)):(xn.expandByPoint(ur.min),xn.expandByPoint(ur.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yn.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),Yn.add(Es)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new z,l[I]=new z;let u=new z,h=new z,d=new z,m=new gt,p=new gt,_=new gt,x=new z,f=new z;function v(I,A,D){c[I]=c[A]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),p.sub(m),_.sub(m);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(F),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(F),a[I].add(x),a[A].add(x),a[D].add(x),l[I].add(f),l[A].add(f),l[D].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,A=w.length;I<A;++I){let D=w[I],F=D.start,N=D.count;for(let G=F,J=Math.min(t.count,F+N);G<J;G+=3)v(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new z,T=new z,M=new z,g=new z;function b(I){M.fromBufferAttribute(s,I),g.copy(M);let A=a[I];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,A);let F=T.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,A=n.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),m=0,p=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let f=0;f<u;f++)d[p++]=c[m++]}return new oe(d,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ic=new z,Cp=new z,Pp=new Kt,Fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ip=0,li=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Zs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Pc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oi=new z,sc=new z,Ro=new z,Co=new z,zs=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Co.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),u=Math.abs(1-o*o),h,d,m,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sc).addScaledVector(Ro,d),m}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,m=t.z-o.z,p=e.x-o.x,_=e.y-o.y,x=e.z-o.z,f=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u),g,b,I,A,D,F,N,G,J,nt,Y,st;if(y>=T&&y>=M?(I=l,F=h,J=p,st=f,l>=0?(g=c,b=u,A=d,D=m,N=_,G=x,nt=v,Y=w):(g=u,b=c,A=m,D=d,N=x,G=_,nt=w,Y=v)):T>=M?(I=c,F=d,J=_,st=v,c>=0?(g=u,b=l,A=m,D=h,N=x,G=p,nt=w,Y=f):(g=l,b=u,A=h,D=m,N=p,G=x,nt=f,Y=w)):(I=u,F=m,J=x,st=w,u>=0?(g=l,b=c,A=h,D=d,N=p,G=_,nt=f,Y=v):(g=c,b=l,A=d,D=h,N=_,G=p,nt=v,Y=f)),I===0)return null;let j=g/I,rt=b/I,xt=1/I,wt=A-j*F,kt=D-rt*F,et=N-j*J,U=G-rt*J,at=nt-j*st,mt=Y-rt*st,ct=at*U-mt*et,St=wt*mt-kt*at,zt=et*kt-U*wt;if(s){if(ct<0||St<0||zt<0)return null}else if((ct<0||St<0||zt<0)&&(ct>0||St>0||zt>0))return null;let Tt=ct+St+zt;if(Tt===0)return null;let It=xt*(ct*F+St*J+zt*st);return(Tt>0?It<0:It>0)?null:this.at(It/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new qt,Zi=new zs,Po=new Bn,uu=new z,Io=new z,Lo=new z,Do=new z,du=new z,fu=new z,pu=new z,No=new gt,Uo=new gt,Fo=new gt,rc=new ce,Oo=new ce,mu=new z,Bo=new z,Nt=class extends Ge{constructor(t=new ve,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Oo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(rc.fromBufferAttribute(o[c],e),a?Oo.addScaledVector(rc,h):Oo.addScaledVector(rc.sub(n),h))}n.add(Oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Po.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Po,uu)===null||Zi.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let x=d[p],f=o[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let y=v,T=w;y<T;y+=3){let M=a.getX(y),g=a.getX(y+1),b=a.getX(y+2);s=zo(this,f,t,n,c,u,h,M,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let x=p,f=_;x<f;x+=3){let v=a.getX(x),w=a.getX(x+1),y=a.getX(x+2);s=zo(this,o,t,n,c,u,h,v,w,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let x=d[p],f=o[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let y=v,T=w;y<T;y+=3){let M=y,g=y+1,b=y+2;s=zo(this,f,t,n,c,u,h,M,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let x=p,f=_;x<f;x+=3){let v=x,w=x+1,y=x+2;s=zo(this,o,t,n,c,u,h,v,w,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};dr=new ce,gu=new ce,xu=new ce,vu=new ce,fr=new ce,Ho=new z,oc=new Bn,_u=new qt,ac=new zs,Tr=class extends Nt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(s),t.ray.intersectsSphere(oc)!==!1&&(_u.copy(s).invert(),ac.copy(t.ray).applyMatrix4(_u),!(this.boundingBox!==null&&ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ac)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(fr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,fr),n.x=fr.x,n.y=fr.y,n.z=fr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;gu.fromBufferAttribute(s.attributes.skinIndex,t),xu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(dr.copy(e),e.set(0,0,0,0)):(dr.set(e.x,e.y,e.z,1),e.set(0,0,0)),dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=xu.getComponent(r);if(o!==0){let a=gu.getComponent(r);vu.copy(dr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(vu,o)}}return e.isVector4&&(e.w=dr.w),e.applyMatrix4(this.bindMatrixInverse)}},Hs=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ie,u=Ie,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yu=new qt,Dp=new qt,Ar=class i{constructor(t=[],e=[]){this.uuid=Oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Dp;yu.multiplyMatrices(a,e[r]),yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new bi(e,t,t,Cn,rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Wt("Skeleton: No bone found with UUID:",r),o=new Hs),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ei=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new qt,Mu=new qt,ko=[],Su=new On,Np=new qt,pr=new Nt,mr=new Bn,wi=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Su.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),mr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Mu.multiplyMatrices(n,ws),pr.matrixWorld=Mu,pr.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,Oa,rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new Bn,Up=new gt(.5,.5),Go=new z,Ti=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],p=r[8],_=r[9],x=r[10],f=r[11],v=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,m-u,f-p,T-v).normalize(),s[1].setComponents(c+o,m+u,f+p,T+v).normalize(),s[2].setComponents(c+a,m+h,f+_,T+w).normalize(),s[3].setComponents(c-a,m-h,f-_,T-w).normalize(),n)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,m-d,f-x,T-y).normalize();else if(s[4].setComponents(c-l,m-d,f-x,T-y).normalize(),e===En)s[5].setComponents(c+l,m+d,f+x,T+y).normalize();else if(e===Ls)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Up.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new qt,da=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},fa=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new qt,xc=new zs,Vo=new Bn,Wo=new z,Kn=class extends Ge{constructor(t=new ve,e=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;Eu.copy(s).invert(),xc.copy(t.ray).applyMatrix4(Eu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=d,_=m;p<_;p++){let x=c.getX(p);Wo.fromBufferAttribute(h,x),wu(Wo,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=d,_=m;p<_;p++)Wo.fromBufferAttribute(h,p),wu(Wo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Rr=class extends sn{constructor(t=[],e=ci,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class extends sn{constructor(t,e,n=yn,s,r,o,a=Ie,l=Ie,c,u=Jn,h=1){if(u!==Jn&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends Hn{constructor(t,e=yn,n=ci,s,r,o=Ie,a=Ie,l,c=Jn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function p(_,x,f,v,w,y,T,M,g,b,I){let A=y/g,D=T/b,F=y/2,N=T/2,G=M/2,J=g+1,nt=b+1,Y=0,st=0,j=new z;for(let rt=0;rt<nt;rt++){let xt=rt*D-N;for(let wt=0;wt<J;wt++){let kt=wt*A-F;j[_]=kt*v,j[x]=xt*w,j[f]=G,c.push(j.x,j.y,j.z),j[_]=0,j[x]=0,j[f]=M>0?1:-1,u.push(j.x,j.y,j.z),h.push(wt/g),h.push(1-rt/b),Y+=1}}for(let rt=0;rt<b;rt++)for(let xt=0;xt<g;xt++){let wt=d+xt+J*rt,kt=d+xt+J*(rt+1),et=d+(xt+1)+J*(rt+1),U=d+(xt+1)+J*rt;l.push(wt,kt,U),l.push(kt,et,U),st+=6}a.addGroup(m,st,I),m+=st,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ir=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,u=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=n+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],p=0,_=[],x=n/2,f=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(m,2));function v(){let y=new z,T=new z,M=0,g=(e-t)/n;for(let b=0;b<=r;b++){let I=[],A=b/r,D=A*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,G=N*l+a,J=Math.sin(G),nt=Math.cos(G);T.x=D*J,T.y=-A*n+x,T.z=D*nt,h.push(T.x,T.y,T.z),y.set(J,g,nt).normalize(),d.push(y.x,y.y,y.z),m.push(N,1-A),I.push(p++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let A=_[I][b],D=_[I+1][b],F=_[I+1][b+1],N=_[I][b+1];(t>0||I!==0)&&(u.push(A,D,N),M+=3),(e>0||I!==r-1)&&(u.push(D,F,N),M+=3)}c.addGroup(f,M,0),f+=M}function w(y){let T=p,M=new gt,g=new z,b=0,I=y===!0?t:e,A=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,x*A,0),d.push(0,A,0),m.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let G=F/s*l+a,J=Math.cos(G),nt=Math.sin(G);g.x=I*nt,g.y=x*A,g.z=I*J,h.push(g.x,g.y,g.z),d.push(0,A,0),M.x=J*.5+.5,M.y=nt*.5*A+.5,m.push(M.x,M.y),p++}for(let F=0;F<s;F++){let N=T+F,G=D+F;y===!0?u.push(G,G+1,N):u.push(G+1,G,N),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new qt;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*h+this.aX,c=d*h+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends ks{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Tu=new z,Au=new z,lc=new jc,cc=new jc,hc=new jc,ma=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Au.subVectors(s[0],s[1]).add(s[0]),c=Au);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),p<1e-4&&(p=_),x<1e-4&&(x=_),lc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,x),cc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,x),hc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,x)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),cc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),hc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(lc.calc(l),cc.calc(l),hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Lr=class extends vn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends vn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dr=class extends vn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends vn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends vn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends vn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y),_r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,u.x,h.x),Ru(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:Lr,CubicBezierCurve3:ga,EllipseCurve:ks,LineCurve:Dr,LineCurve3:xa,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:va,SplineCurve:Ur}),_a=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Dr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Nr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ks(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends Ai{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ai().fromJSON(s))}return this}};Mc=class{static triangulate(t,e,n=2){return Vp(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let o=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Iu(n,e[l]);let a=Mc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};zr=class i extends ve{constructor(t=new Ri([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:om,w,y=!1,T,M,g,b;if(f){w=f.getSpacedPoints(u),y=!0,d=!1;let H=f.isCatmullRomCurve3?f.closed:!1;T=f.computeFrenetFrames(u,H),M=new z,g=new z,b=new z}d||(x=0,m=0,p=0,_=0);let I=a.extractPoints(c),A=I.shape,D=I.holes;!$i.isClockWise(A)&&(A=A.reverse());for(let H=0,ht=D.length;H<ht;H++){let lt=D[H];$i.isClockWise(lt)&&(D[H]=lt.reverse())}function N(H){let lt=10000000000000001e-36,vt=H[0];for(let pt=1;pt<=H.length;pt++){let Gt=pt%H.length,Pt=H[Gt],Qt=Pt.x-vt.x,$t=Pt.y-vt.y,he=Qt*Qt+$t*$t,O=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(vt.x),Math.abs(vt.y)),re=lt*O*O;if(he<=re){H.splice(Gt,1),pt--;continue}vt=Pt}}N(A),D.forEach(N);let G=D.length,J=A;for(let H=0;H<G;H++){let ht=D[H];A=A.concat(ht)}function nt(H,ht,lt){return ht||Yt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(ht,lt)}let Y=A.length;function st(H,ht,lt){let vt,pt,Gt,Pt=H.x-ht.x,Qt=H.y-ht.y,$t=lt.x-H.x,he=lt.y-H.y,O=Pt*Pt+Qt*Qt,re=Pt*he-Qt*$t;if(Math.abs(re)>Number.EPSILON){let jt=Math.sqrt(O),ye=Math.sqrt($t*$t+he*he),_t=ht.x-Qt/jt,Ae=ht.y+Pt/jt,Ht=lt.x-he/ye,Zt=lt.y+$t/ye,R=((Ht-_t)*he-(Zt-Ae)*$t)/(Pt*he-Qt*$t);vt=_t+Pt*R-H.x,pt=Ae+Qt*R-H.y;let S=vt*vt+pt*pt;if(S<=2)return new gt(vt,pt);Gt=Math.sqrt(S/2)}else{let jt=!1;Pt>Number.EPSILON?$t>Number.EPSILON&&(jt=!0):Pt<-Number.EPSILON?$t<-Number.EPSILON&&(jt=!0):Math.sign(Qt)===Math.sign(he)&&(jt=!0),jt?(vt=-Qt,pt=Pt,Gt=Math.sqrt(O)):(vt=Pt,pt=Qt,Gt=Math.sqrt(O/2))}return new gt(vt/Gt,pt/Gt)}let j=[];for(let H=0,ht=J.length,lt=ht-1,vt=H+1;H<ht;H++,lt++,vt++)lt===ht&&(lt=0),vt===ht&&(vt=0),j[H]=st(J[H],J[lt],J[vt]);let rt=[],xt,wt=j.concat();for(let H=0,ht=G;H<ht;H++){let lt=D[H];xt=[];for(let vt=0,pt=lt.length,Gt=pt-1,Pt=vt+1;vt<pt;vt++,Gt++,Pt++)Gt===pt&&(Gt=0),Pt===pt&&(Pt=0),xt[vt]=st(lt[vt],lt[Gt],lt[Pt]);rt.push(xt),wt=wt.concat(xt)}let kt;if(x===0)kt=$i.triangulateShape(J,D);else{let H=[],ht=[];for(let lt=0;lt<x;lt++){let vt=lt/x,pt=m*Math.cos(vt*Math.PI/2),Gt=p*Math.sin(vt*Math.PI/2)+_;for(let Pt=0,Qt=J.length;Pt<Qt;Pt++){let $t=nt(J[Pt],j[Pt],Gt);St($t.x,$t.y,-pt),vt===0&&H.push($t)}for(let Pt=0,Qt=G;Pt<Qt;Pt++){let $t=D[Pt];xt=rt[Pt];let he=[];for(let O=0,re=$t.length;O<re;O++){let jt=nt($t[O],xt[O],Gt);St(jt.x,jt.y,-pt),vt===0&&he.push(jt)}vt===0&&ht.push(he)}}kt=$i.triangulateShape(H,ht)}let et=kt.length,U=p+_;for(let H=0;H<Y;H++){let ht=d?nt(A[H],wt[H],U):A[H];y?(g.copy(T.normals[0]).multiplyScalar(ht.x),M.copy(T.binormals[0]).multiplyScalar(ht.y),b.copy(w[0]).add(g).add(M),St(b.x,b.y,b.z)):St(ht.x,ht.y,0)}for(let H=1;H<=u;H++)for(let ht=0;ht<Y;ht++){let lt=d?nt(A[ht],wt[ht],U):A[ht];y?(g.copy(T.normals[H]).multiplyScalar(lt.x),M.copy(T.binormals[H]).multiplyScalar(lt.y),b.copy(w[H]).add(g).add(M),St(b.x,b.y,b.z)):St(lt.x,lt.y,h/u*H)}for(let H=x-1;H>=0;H--){let ht=H/x,lt=m*Math.cos(ht*Math.PI/2),vt=p*Math.sin(ht*Math.PI/2)+_;for(let pt=0,Gt=J.length;pt<Gt;pt++){let Pt=nt(J[pt],j[pt],vt);St(Pt.x,Pt.y,h+lt)}for(let pt=0,Gt=D.length;pt<Gt;pt++){let Pt=D[pt];xt=rt[pt];for(let Qt=0,$t=Pt.length;Qt<$t;Qt++){let he=nt(Pt[Qt],xt[Qt],vt);y?St(he.x,he.y+w[u-1].y,w[u-1].x+lt):St(he.x,he.y,h+lt)}}}at(),mt();function at(){let H=s.length/3;if(d){let ht=0,lt=Y*ht;for(let vt=0;vt<et;vt++){let pt=kt[vt];zt(pt[2]+lt,pt[1]+lt,pt[0]+lt)}ht=u+x*2,lt=Y*ht;for(let vt=0;vt<et;vt++){let pt=kt[vt];zt(pt[0]+lt,pt[1]+lt,pt[2]+lt)}}else{for(let ht=0;ht<et;ht++){let lt=kt[ht];zt(lt[2],lt[1],lt[0])}for(let ht=0;ht<et;ht++){let lt=kt[ht];zt(lt[0]+Y*u,lt[1]+Y*u,lt[2]+Y*u)}}n.addGroup(H,s.length/3-H,0)}function mt(){let H=s.length/3,ht=0;ct(J,ht),ht+=J.length;for(let lt=0,vt=D.length;lt<vt;lt++){let pt=D[lt];ct(pt,ht),ht+=pt.length}n.addGroup(H,s.length/3-H,1)}function ct(H,ht){let lt=H.length;for(;--lt>=0;){let vt=lt,pt=lt-1;pt<0&&(pt=H.length-1);for(let Gt=0,Pt=u+x*2;Gt<Pt;Gt++){let Qt=Y*Gt,$t=Y*(Gt+1),he=ht+vt+Qt,O=ht+pt+Qt,re=ht+pt+$t,jt=ht+vt+$t;Tt(he,O,re,jt)}}}function St(H,ht,lt){l.push(H),l.push(ht),l.push(lt)}function zt(H,ht,lt){It(H),It(ht),It(lt);let vt=s.length/3,pt=v.generateTopUV(n,s,vt-3,vt-2,vt-1);Xt(pt[0]),Xt(pt[1]),Xt(pt[2])}function Tt(H,ht,lt,vt){It(H),It(ht),It(vt),It(ht),It(lt),It(vt);let pt=s.length/3,Gt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Xt(Gt[0]),Xt(Gt[1]),Xt(Gt[3]),Xt(Gt[1]),Xt(Gt[2]),Xt(Gt[3])}function It(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function Xt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vc[s.type]().fromJSON(s)),new i(n,t.options)}},om={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],m=t[s*3+1],p=t[s*3+2],_=t[r*3],x=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-h),new gt(d,1-p),new gt(_,1-f)]:[new gt(a,1-l),new gt(u,1-h),new gt(m,1-p),new gt(x,1-f)]}};De=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,m=[],p=[],_=[],x=[];for(let f=0;f<u;f++){let v=f*d-o;for(let w=0;w<c;w++){let y=w*h-r;p.push(y,-v,0),_.push(0,0,1),x.push(w/a),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let w=v+c*f,y=v+c*(f+1),T=v+1+c*(f+1),M=v+1+c*f;m.push(w,y,M),m.push(y,T,M)}this.setIndex(m),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qn=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,d=new z,m=[],p=[],_=[],x=[];for(let f=0;f<=n;f++){let v=[],w=f/n,y=o+w*a,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),g=0;f===0&&o===0?g=.5/e:f===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let I=b/e,A=s+I*r;h.x=-M*Math.cos(A),h.y=T,h.z=M*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),x.push(I+g,1-w),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let w=u[f][v+1],y=u[f][v],T=u[f+1][v],M=u[f+1][v+1];(f!==0||o>0)&&m.push(w,y,M),(f!==n-1||l<Math.PI)&&m.push(y,T,M)}this.setIndex(m),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Id={clone:rs,merge:on},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vs=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ln=class extends Fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ya=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:r=t,a=2*e-n;break;case gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:o=t,l=2*n-e;break;case gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),_=p*p,x=_*p,f=-d*x+2*d*_-d*p,v=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-m)*x+(1.5+m)*_+.5*p,y=m*x-m*_;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+v*o[c+T]+w*o[l+T]+y*o[h+T];return r}},ba=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ea=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),_=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*p;return r}let d=a*2,m=t-1;for(let p=0;p!==a;++p){let _=o[c+p],x=o[l+p],f=m*d+p*2,v=h[f],w=h[f+1],y=t*d+p*2,T=u[y],M=u[y+1],g=dm(n,e,v,T,s);r[p]=Ld(g,_,w,M,x)}return r}};_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yo(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[d+p]||_!==e[m+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=la;Pi=class extends _n{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Mr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;Ta=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";Aa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="number";Ra=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;Ii=class extends _n{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;Ca=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";jo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Uu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Uu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Pa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],p=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new Pa,Ws=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";As=new WeakMap,Ia=class extends Ws{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=jo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=As.get(o);h===void 0&&(h=[],As.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Ds("img");function l(){u(),e&&e(this);let h=As.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}As.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),jo.remove(`image:${t}`);let d=As.get(this)||[];for(let m=0;m<d.length;m++){let p=d[m];p.onError&&p.onError(h)}As.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},kr=class extends Ws{constructor(t){super(t)}load(t,e,n,s){let r=new sn,o=new Ia(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ts=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new qt,Fu=new z,Ou=new z,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new z,Jo=new qe,Zn=new z,Wr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zo,Jo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new z,Bu=new gt,zu=new gt,Ze=class extends Wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sc=class extends Vr{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Qi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Xs=class extends ts{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},bc=class extends Vr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Li=class extends ts{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qs=class extends Wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xr=class extends ts{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Rs=-90,Cs=1,Di=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let l=new Ze(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},La=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},eh="\\[\\]\\.:\\/",fm=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",pm="[^"+eh.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",nh),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),_m=new RegExp("^"+mm+gm+xm+vm+"$"),ym=["material","materials","bones","map"],$o=["__proto__","constructor","prototype"],Ec=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if($o.includes(n)||$o.includes(e.objectIndex)||$o.includes(s)||$o.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ec;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];O_=new Float32Array(1),wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ef(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let _=d[m],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++m,d[m]=x)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function Ml(i,t,e){return new os(i,{minFilter:Gn,generateMipmaps:t,type:Ke,colorSpace:Ki,depthBuffer:e})}function Ks(i,t,e){return new me({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:$e,blending:ns,depthTest:!1,depthWrite:!1})}function Nd(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ud(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function hx(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function dx(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,m=new WeakMap,p=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ci||g===Ui||g===qr||g===Yr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(T):M=t.get(M)}return M}function x(T){let M=T.background,g=m.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==b){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new ah(i)),g.renderTarget=p.fromTexture(M,b,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function f(T){let M=!1,g=_(T);g===null?w(o,a):g&&g.isColor&&(w(g,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let g=_(M);g&&g.isCubeTexture?(c===void 0&&(c=new Nt(new Ye(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nf),c.material.toneMapped=le.getTransfer(g.colorSpace)!==xe,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Nt(new De(2,2),new me({name:"BackgroundMaterial",uniforms:rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,M){T.getRGB(vl,th(i)),e.buffers.color.setClear(vl.r,vl.g,vl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:f,addToRenderList:v,dispose:y}}function fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,F,N,G,J){let nt=!1,Y=h(D,G,N,F);r!==Y&&(r=Y,c(r.object)),nt=m(D,G,N,J),nt&&p(D,G,N,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(D,F,N,G),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,F,N,G){let J=G.wireframe===!0,nt=n[F.id];nt===void 0&&(nt={},n[F.id]=nt);let Y=D.isInstancedMesh===!0?D.id:0,st=nt[Y];st===void 0&&(st={},nt[Y]=st);let j=st[N.id];j===void 0&&(j={},st[N.id]=j);let rt=j[J];return rt===void 0&&(rt=d(l()),j[J]=rt),rt}function d(D){let F=[],N=[],G=[];for(let J=0;J<e;J++)F[J]=0,N[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:G,object:D,attributes:{},index:null}}function m(D,F,N,G){let J=r.attributes,nt=F.attributes,Y=0,st=N.getAttributes();for(let j in st)if(st[j].location>=0){let xt=J[j],wt=nt[j];if(wt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function p(D,F,N,G){let J={},nt=F.attributes,Y=0,st=N.getAttributes();for(let j in st)if(st[j].location>=0){let xt=nt[j];xt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor));let wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),J[j]=wt,Y++}r.attributes=J,r.attributesNum=Y,r.index=G}function _(){let D=r.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function x(D){f(D,0)}function f(D,F){let N=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;N[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),J[D]!==F&&(i.vertexAttribDivisor(D,F),J[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let N=0,G=F.length;N<G;N++)F[N]!==D[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function w(D,F,N,G,J,nt,Y){Y===!0?i.vertexAttribIPointer(D,F,N,J,nt):i.vertexAttribPointer(D,F,N,G,J,nt)}function y(D,F,N,G){_();let J=G.attributes,nt=N.getAttributes(),Y=F.defaultAttributeValues;for(let st in nt){let j=nt[st];if(j.location>=0){let rt=J[st];if(rt===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),rt!==void 0){let xt=rt.normalized,wt=rt.itemSize,kt=t.get(rt);if(kt===void 0)continue;let et=kt.buffer,U=kt.type,at=kt.bytesPerElement,mt=U===i.INT||U===i.UNSIGNED_INT||rt.gpuType===Na;if(rt.isInterleavedBufferAttribute){let ct=rt.data,St=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,zt=rt.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Tt=0;Tt<j.locationSize;Tt++)f(j.location+Tt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<j.locationSize;Tt++)x(j.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Tt=0;Tt<j.locationSize;Tt++)w(j.location+Tt,wt/j.locationSize,U,xt,St*at,(zt+wt/j.locationSize*Tt)*at,mt)}else{if(rt.isInstancedBufferAttribute){for(let ct=0;ct<j.locationSize;ct++)f(j.location+ct,rt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<j.locationSize;ct++)x(j.location+ct);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ct=0;ct<j.locationSize;ct++)w(j.location+ct,wt/j.locationSize,U,xt,wt*at,wt/j.locationSize*ct*at,mt)}}else if(Y!==void 0){let xt=Y[st];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(j.location,xt);break;case 3:i.vertexAttrib3fv(j.location,xt);break;case 4:i.vertexAttrib4fv(j.location,xt);break;default:i.vertexAttrib1fv(j.location,xt)}}}}v()}function T(){I();for(let D in n){let F=n[D];for(let N in F){let G=F[N];for(let J in G){let nt=G[J];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete G[J]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let N in F){let G=F[N];for(let J in G){let nt=G[J];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete G[J]}}delete n[D.id]}function g(D){for(let F in n){let N=n[F];for(let G in N){let J=N[G];if(J[D.id]===void 0)continue;let nt=J[D.id];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete J[D.id]}}}function b(D){for(let F in n){let N=n[F],G=D.isInstancedMesh===!0?D.id:0,J=N[G];if(J!==void 0){for(let nt in J){let Y=J[nt];for(let st in Y)u(Y[st].object),delete Y[st];delete J[nt]}delete N[G],Object.keys(N).length===0&&delete n[F]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==un&&g!==rn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:M}}function gx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,f=i.get(h);if(!s||p===null||p.length===0||r&&!x)r?u(null):c();else{let v=r?0:n,w=v*4,y=f.clippingState||null;l.value=y,y=u(p,d,w,m);for(let T=0;T!==w;++T)y[T]=e[T];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,p){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=l.value,p!==!0||x===null){let f=m+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<f)&&(x=new Float32Array(f));for(let w=0,y=m;w!==_;++w,y+=4)o.copy(h[w]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Sx(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bx(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===qr||m===Yr)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new os(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===qr||m===Yr,_=m===ci||m===Ui;if(p||_){let x=e.get(d),f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new as(i)),x=p?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new as(i)),x=p?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function a(d,m){return m===qr?d.mapping=ci:m===Yr&&(d.mapping=Ui),d}function l(d){let m=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){let m=d.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function h(p){let _=p.index,x=p.attributes.position,f=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,w=x.count>=65535?Bs:Os,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let g=_.array;f=_.version;for(let b=0,I=0;b<v;b+=3){let A=g[b+0],D=g[b+1],F=g[b+2];T[I++]=A,T[I++]=D,T[I++]=D,T[I++]=F,T[I++]=F,T[I++]=A}}else{f=x.version;for(let g=0,b=0;g<v;g+=3){let I=g+0,A=g+1,D=g+2;T[b++]=I,T[b++]=A,T[b++]=A,T[b++]=D,T[b++]=D,T[b++]=I}}y.version=f;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&h(p)}else h(p);return r.get(p)}function m(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function Rx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*o,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let _=0;for(let x=0;x<m;x++)_+=d[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Px(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*h),g=new br(M,y,T,h);g.type=rn,g.needsUpdate=!0;let b=w*4;for(let A=0;A<h;A++){let D=x[A],F=f[A],N=v[A],G=y*T*4*A;for(let J=0;J<D.count;J++){let nt=J*b;m===!0&&(s.fromBufferAttribute(D,J),M[G+nt+0]=s.x,M[G+nt+1]=s.y,M[G+nt+2]=s.z,M[G+nt+3]=0),p===!0&&(s.fromBufferAttribute(F,J),M[G+nt+4]=s.x,M[G+nt+5]=s.y,M[G+nt+6]=s.z,M[G+nt+7]=0),_===!0&&(s.fromBufferAttribute(N,J),M[G+nt+8]=s.x,M[G+nt+9]=s.y,M[G+nt+10]=s.z,M[G+nt+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new gt(y,T)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ix(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function Dx(i,t,e,n,s,r){let o=new Ue(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ve;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let h=new Vs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(u,h),m=new qs(-1,1,1,-1,0,1),p=null,_=null,x=!1,f,v=null,w=[],y=!1,T=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),l!==null&&l.setSize(M,g);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(M,g)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let g=o.width,b=o.height;w.length>0&&a===null&&(a=new Ue(g,b,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(g,b,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Hn(g,b),r===!0&&(c.format=jn,c.type=ss)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(g,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,g){if(x||M.toneMapping===Rn&&w.length===0)return!1;if(v=g,g!==null){let b=g.width,I=g.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return y===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Rn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=f,x=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let I=o,A=a;for(let D=0;D<w.length;D++){let F=w[D];F.enabled!==!1&&(F.render(M,A,I,b),F.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,h.defines={},le.getTransfer(p)===xe&&(h.defines.SRGB_TRANSFER="");let D=Lx[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(d,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=zd[t];e===void 0&&(e=new Int32Array(t),zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),We(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;kd.set(n),i.uniformMatrix3fv(this.addr,!1,kd),We(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),We(e,n)}}function kx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function El(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(af):r=of,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(lf):r=uf,e.setTextureCube(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function jx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Qx}}function tv(i,t){i.uniform1fv(this.addr,t)}function ev(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function nv(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function iv(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function sv(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ov(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function av(i,t){i.uniform1iv(this.addr,t)}function lv(i,t){i.uniform2iv(this.addr,t)}function cv(i,t){i.uniform3iv(this.addr,t)}function hv(i,t){i.uniform4iv(this.addr,t)}function uv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function fv(i,t){i.uniform3uiv(this.addr,t)}function pv(i,t){i.uniform4uiv(this.addr,t)}function mv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=El(af):o=of;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hf,r[o])}function xv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=El(lf):o=uf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function vv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cf,r[o])}function _v(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vd(e,c===void 0?new lh(a,i,t):new ch(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new hh(a),Vd(e,h)),e=h}}}function Wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Ev(i){le._getMatrix(Xd,le.workingColorSpace,i);let t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bv(i.getShaderSource(t),a)}else return r}function wv(i,t){let e=Ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Av(i,t){let e=Tv[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Rv(){le.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function io(i){return i!==""}function Yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function uh(i){return i.replace(Lv,Dv)}function Dv(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}function Jd(i){return i.replace(Nv,Uv)}function Uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ov(i){return Fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[i.combine]||"ENVMAP_BLENDING_NONE"}function Gv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zv(e),h=kv(e),d=Cv(e),m=Pv(r),p=s.createProgram(),_,x,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),x.length>0&&(x+=`
`)):(_=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),x=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?te.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=uh(o),o=Yd(o,e),o=Zd(o,e),a=uh(a),a=Yd(a,e),a=Zd(a,e),o=Jd(o),a=Jd(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===to?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===to?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=f+_+o,w=f+x+a,y=Wd(s,s.VERTEX_SHADER,v),T=Wd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(T)||"",G=D.trim(),J=F.trim(),nt=N.trim(),Y=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let j=qd(s,y,"vertex"),rt=qd(s,T,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+j+`
`+rt)}else G!==""?Wt("WebGLProgram: Program Info Log:",G):(J===""||nt==="")&&(st=!1);st&&(A.diagnostics={runnable:Y,programLog:G,vertexShader:{log:J,prefix:_},fragmentShader:{log:nt,prefix:x}})}s.deleteShader(y),s.deleteShader(T),g=new $s(s,p),b=Iv(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Mv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function Wv(i){return i===Fi||i===Qr||i===jr}function Xv(i,t,e,n,s,r){let o=new Er,a=new dh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,I,A,D,F){let N=A.fog,G=D.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||J,nt),st=d[g.type],j=n.precision;g.precision!==null&&(j=n.getMaxPrecision(g.precision),j!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",j,"instead."));let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=rt!==void 0?rt.length:0,wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let kt,et,U,at;if(st){let At=ei[st];kt=At.vertexShader,et=At.fragmentShader}else{kt=g.vertexShader,et=g.fragmentShader;let At=a.getVertexShaderStage(g),ne=a.getFragmentShaderStage(g);a.update(g,At,ne),U=At.id,at=ne.id}let mt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),St=D.isInstancedMesh===!0,zt=D.isBatchedMesh===!0,Tt=!!g.map,It=!!g.matcap,Xt=!!Y,H=Xt&&Y.isPMREMTexture===!0,ht=!!g.aoMap,lt=!!g.lightMap,vt=!!g.bumpMap&&g.wireframe===!1,pt=!!g.normalMap,Gt=!!g.displacementMap,Pt=!!g.emissiveMap,Qt=!!g.metalnessMap,$t=!!g.roughnessMap,he=g.anisotropy>0,O=g.clearcoat>0,re=g.diffuseRoughness>0,jt=g.dispersion>0,ye=g.retroreflectivity>0,_t=g.iridescence>0,Ae=g.sheen>0,Ht=g.transmission>0,Zt=he&&!!g.anisotropyMap,R=O&&!!g.clearcoatMap,S=O&&!!g.clearcoatNormalMap,q=O&&!!g.clearcoatRoughnessMap,L=re&&!!g.diffuseRoughnessMap,P=_t&&!!g.iridescenceMap,X=_t&&!!g.iridescenceThicknessMap,W=Ae&&!!g.sheenColorMap,V=Ae&&!!g.sheenRoughnessMap,k=!!g.specularMap,it=!!g.specularColorMap,ut=!!g.specularIntensityMap,C=Ht&&!!g.transmissionMap,Z=Ht&&!!g.thicknessMap,ot=!!g.gradientMap,dt=!!g.alphaMap,yt=g.alphaTest>0,Mt=!!g.alphaHash,Ot=!!g.extensions,ft=Rn;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ee=H?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Bt={shaderID:st,shaderType:g.type,shaderName:g.name,vertexShader:kt,fragmentShader:et,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:j,batching:zt,batchingColor:zt&&D._colorsTexture!==null,instancing:St,instancingColor:St&&D.instanceColor!==null,instancingMorph:St&&D.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:It,envMap:Xt,envMapMode:Xt&&Y.mapping,envMapPMREM:H,envMapMaxLod:H?ee.length-1:null,envMapSize:H?ee[0].width:null,aoMap:ht,lightMap:lt,bumpMap:vt,normalMap:pt,displacementMap:Gt,emissiveMap:Pt,normalMapObjectSpace:pt&&g.normalMapType===dd,normalMapTangentSpace:pt&&g.normalMapType===xl,packedNormalMap:pt&&g.normalMapType===xl&&Wv(g.normalMap.format),metalnessMap:Qt,roughnessMap:$t,anisotropy:he,anisotropyMap:Zt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:re,diffuseRoughnessMap:L,dispersion:jt,retroreflection:ye,iridescence:_t,iridescenceMap:P,iridescenceThicknessMap:X,sheen:Ae,sheenColorMap:W,sheenRoughnessMap:V,specularMap:k,specularColorMap:it,specularIntensityMap:ut,transmission:Ht,transmissionMap:C,thicknessMap:Z,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:Mt,combine:g.combine,mapUv:Tt&&m(g.map.channel),aoMapUv:ht&&m(g.aoMap.channel),lightMapUv:lt&&m(g.lightMap.channel),bumpMapUv:vt&&m(g.bumpMap.channel),normalMapUv:pt&&m(g.normalMap.channel),displacementMapUv:Gt&&m(g.displacementMap.channel),emissiveMapUv:Pt&&m(g.emissiveMap.channel),metalnessMapUv:Qt&&m(g.metalnessMap.channel),roughnessMapUv:$t&&m(g.roughnessMap.channel),anisotropyMapUv:Zt&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:P&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:X&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:W&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(g.sheenRoughnessMap.channel),specularMapUv:k&&m(g.specularMap.channel),specularColorMapUv:it&&m(g.specularColorMap.channel),specularIntensityMapUv:ut&&m(g.specularIntensityMap.channel),transmissionMapUv:C&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:dt&&m(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||he),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Tt||dt),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&pt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ne,flipSided:g.side===$e,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(b,g),f(b,g)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=d[g.type],I;if(b){let A=ei[b];I=Id.clone(A.uniforms)}else I=g.uniforms;return I}function w(g,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new Gv(i,b,g,s),c.push(I),u.set(b,I)),I}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function qv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,p,_,x,f){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:m,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},i[t]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=f),t++,v}function l(d,m,p,_,x,f,v){v.reversedDepth===!0&&(x=-x);let w=a(d,m,p,_,x,f);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,m,p,_,x,f){let v=a(d,m,p,_,x,f);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,m){e.length>1&&e.sort(d||Yv),n.length>1&&n.sort(m||Kd),s.length>1&&s.sort(m||Kd)}function h(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qd,i.set(n,[o])):s>=r.length?(o=new Qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Jv,e=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new qt,o=new qt;function a(c){let u=0,h=0,d=0,m=0,p=0,_=0,x=0,f=0,v=0,w=0,y=0,T=0,M=0,g=0,b=0,I=0;c.sort(Qv);for(let D=0,F=c.length;D<F;D++){let N=c[D],G=N.color,J=N.intensity,nt=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=G.r*J,h+=G.g*J,d+=G.b*J;else if(N.isSunLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,rt=e.get(N);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=Y;let xt=j.getViewportCount();for(let wt=0;wt<xt;wt++)n.sunShadowMatrix[_+wt]=j.getMatrix(wt),n.sunShadowCascade[_+wt]=j._cascadeData[wt];_+=xt,p++}n.sun[m]=st,m++}else if(N.isDirectionalLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,rt=e.get(N);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=Y,n.directionalShadowMatrix[x]=N.shadow.matrix,T++}n.directional[x]=st,x++}else if(N.isSpotLight){let st=t.get(N);st.position.setFromMatrixPosition(N.matrixWorld),st.color.copy(G).multiplyScalar(J),st.distance=nt,st.coneCos=Math.cos(N.angle),st.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),st.decay=N.decay,n.spot[v]=st;let j=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,j.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=j.matrix,N.castShadow){let rt=e.get(N);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=Y,g++}v++}else if(N.isRectAreaLight){let st=t.get(N);st.color.copy(G).multiplyScalar(J),st.halfWidth.set(N.width*.5,0,0),st.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=st,w++}else if(N.isPointLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),st.distance=N.distance,st.decay=N.decay,N.castShadow){let j=N.shadow,rt=e.get(N);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,rt.shadowCameraNear=j.camera.near,rt.shadowCameraFar=j.camera.far,n.pointShadow[f]=rt,n.pointShadowMap[f]=Y,n.pointShadowMatrix[f]=N.shadow.matrix,M++}n.point[f]=st,f++}else if(N.isHemisphereLight){let st=t.get(N);st.skyColor.copy(N.color).multiplyScalar(J),st.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[y]=st,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.sunLength!==m||A.directionalLength!==x||A.pointLength!==f||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=w,n.point.length=f,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,A.sunLength=m,A.directionalLength=x,A.pointLength=f,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=b,n.version=Kv++)}function l(c,u){let h=0,d=0,m=0,p=0,_=0,x=0,f=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),h++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function jd(i){let t=new jv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jd(i),t.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function r_(i,t,e){let n=new Ti,s=new gt,r=new gt,o=new ce,a=new ya,l=new Ma,c={},u=e.maxTextureSize,h={[Ni]:$e,[$e]:Ni,[Ne]:Ne},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let f=this.type;this.render=function(M,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Gu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ns),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=f!==this.type;N&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(J=>J.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,J=M.length;G<J;G++){let nt=M[G],Y=nt.shadow;if(Y===void 0){Wt("WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let st=Y.getFrameExtents();s.multiply(st),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ys){if(nt.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ue(s.x,s.y,{format:Fi,type:Ke,minFilter:Je,magFilter:Je,generateMipmaps:!1}),Y.map.texture.name=nt.name+".shadowMap",Y.map.depthTexture=new Hn(s.x,s.y,rn),Y.map.depthTexture.name=nt.name+".shadowMapDepth",Y.map.depthTexture.format=Jn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ie,Y.map.depthTexture.magFilter=Ie}else nt.isPointLight?(Y.map=new os(s.x),Y.map.depthTexture=new Cr(s.x,yn)):(Y.map=new Ue(s.x,s.y),Y.map.depthTexture=new Hn(s.x,s.y,yn)),Y.map.depthTexture.name=nt.name+".shadowMap",Y.map.depthTexture.format=Jn,this.type===es?(Y.map.depthTexture.compareFunction=j?Zc:Yc,Y.map.depthTexture.minFilter=Je,Y.map.depthTexture.magFilter=Je):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ie,Y.map.depthTexture.magFilter=Ie);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let rt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();nt.isPointLight!==!0&&Y.updateMatrices(nt,b);let xt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let wt=0;wt<rt;wt++){let kt=Y.getCamera(wt);if(nt.isPointLight){let et=Y.camera,U=Y.matrix,at=nt.distance||et.far;at!==et.far&&(et.far=at,et.updateProjectionMatrix()),no.setFromMatrixPosition(nt.matrixWorld),et.position.copy(no),oh.copy(et.position),oh.add(i_[wt]),et.up.copy(s_[wt]),et.lookAt(oh),et.updateMatrixWorld(),U.makeTranslation(-no.x,-no.y,-no.z),tf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(tf,et.coordinateSystem,et.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(Y.map),i.clear());let et=Y.getViewport(wt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(o)}n=Y.getFrustum(wt),y(g,b,kt,nt,xt,this.type)}Y.isPointLightShadow!==!0&&this.type===Ys&&v(Y,b),Y.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(I,A,D)};function v(M,g){let b=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ue(s.x,s.y,{format:Fi,type:Ke}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,m,_,null)}function w(M,g,b,I){let A=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=A.uuid,N=g.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let J=G[N];J===void 0&&(J=A.clone(),G[N]=J,g.addEventListener("dispose",T)),A=J}if(A.visible=g.visible,A.wireframe=g.wireframe,I===Ys?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:h[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=b}return A}function y(M,g,b,I,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ys)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let G=t.update(M),J=M.material;if(Array.isArray(J)){let nt=G.groups;for(let Y=0,st=nt.length;Y<st;Y++){let j=nt[Y],rt=J[j.materialIndex];if(rt&&rt.visible){let xt=w(M,rt,I,D);M.onBeforeShadow(i,M,g,b,G,xt,j),i.renderBufferDirect(b,null,G,xt,M,j),M.onAfterShadow(i,M,g,b,G,xt,j)}}}else if(J.visible){let nt=w(M,J,I,D);M.onBeforeShadow(i,M,g,b,G,nt,null),i.renderBufferDirect(b,null,G,nt,M,null),M.onAfterShadow(i,M,g,b,G,nt,null)}}let N=M.children;for(let G=0,J=N.length;G<J;G++)y(N[G],g,b,I,A,D)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function o_(i,t){function e(){let C=!1,Z=new ce,ot=null,dt=new ce(0,0,0,0);return{setMask:function(yt){ot!==yt&&!C&&(i.colorMask(yt,yt,yt,yt),ot=yt)},setLocked:function(yt){C=yt},setClear:function(yt,Mt,Ot,ft,ee){ee===!0&&(yt*=ft,Mt*=ft,Ot*=ft),Z.set(yt,Mt,Ot,ft),dt.equals(Z)===!1&&(i.clearColor(yt,Mt,Ot,ft),dt.copy(Z))},reset:function(){C=!1,ot=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,ot=null,dt=null,yt=null;return{setReversed:function(Mt){if(Z!==Mt){let Ot=t.get("EXT_clip_control");Mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let ft=yt;yt=null,this.setClear(ft)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ct(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!C&&(i.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(Z&&(Mt=bd[Mt]),dt!==Mt){switch(Mt){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,Z&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){C=!1,ot=null,dt=null,yt=null,Z=!1}}}function s(){let C=!1,Z=null,ot=null,dt=null,yt=null,Mt=null,Ot=null,ft=null,ee=null;return{setTest:function(Bt){C||(Bt?ct(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Bt){Z!==Bt&&!C&&(i.stencilMask(Bt),Z=Bt)},setFunc:function(Bt,At,ne){(ot!==Bt||dt!==At||yt!==ne)&&(i.stencilFunc(Bt,At,ne),ot=Bt,dt=At,yt=ne)},setOp:function(Bt,At,ne){(Mt!==Bt||Ot!==At||ft!==ne)&&(i.stencilOp(Bt,At,ne),Mt=Bt,Ot=At,ft=ne)},setLocked:function(Bt){C=Bt},setClear:function(Bt){ee!==Bt&&(i.clearStencil(Bt),ee=Bt)},reset:function(){C=!1,Z=null,ot=null,dt=null,yt=null,Mt=null,Ot=null,ft=null,ee=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},m=new WeakMap,p=[],_=null,x=!1,f=null,v=null,w=null,y=null,T=null,M=null,g=null,b=new Ut(0,0,0),I=0,A=!1,D=null,F=null,N=null,G=null,J=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,st=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=st>=1):j.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=st>=2);let rt=null,xt={},wt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),et=new ce().fromArray(wt),U=new ce().fromArray(kt);function at(C,Z,ot,dt){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(C,Mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ot;Ot++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let mt={};mt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Is),pt(!1),Gt(Tc),ct(i.CULL_FACE),lt(ns);function ct(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function St(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function zt(C,Z){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[C]===Z?!1:(i.bindFramebuffer(C,Z),d[C]=Z,!0)}function Tt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function It(C,Z){let ot=p,dt=!1;if(C){ot=m.get(Z),ot===void 0&&(ot=[],m.set(Z,ot));let yt=C.textures;if(ot.length!==yt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Ot=yt.length;Mt<Ot;Mt++)ot[Mt]=i.COLOR_ATTACHMENT0+Mt;ot.length=yt.length,dt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,dt=!0);dt&&i.drawBuffers(ot)}function Xt(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let H={[is]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};H[qu]=i.MIN,H[Yu]=i.MAX;let ht={[Zu]:i.ZERO,[Ju]:i.ONE,[$u]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(C,Z,ot,dt,yt,Mt,Ot,ft,ee,Bt){if(C===ns){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),C!==Vu){if(C!==f||Bt!==A){if((v!==is||T!==is)&&(i.blendEquation(i.FUNC_ADD),v=is,T=is),Bt)switch(C){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",C);break}else switch(C){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",C);break}w=null,y=null,M=null,g=null,b.set(0,0,0),I=0,f=C,A=Bt}return}yt=yt||Z,Mt=Mt||ot,Ot=Ot||dt,(Z!==v||yt!==T)&&(i.blendEquationSeparate(H[Z],H[yt]),v=Z,T=yt),(ot!==w||dt!==y||Mt!==M||Ot!==g)&&(i.blendFuncSeparate(ht[ot],ht[dt],ht[Mt],ht[Ot]),w=ot,y=dt,M=Mt,g=Ot),(ft.equals(b)===!1||ee!==I)&&(i.blendColor(ft.r,ft.g,ft.b,ee),b.copy(ft),I=ee),f=C,A=!1}function vt(C,Z){C.side===Ne?St(i.CULL_FACE):ct(i.CULL_FACE);let ot=C.side===$e;Z&&(ot=!ot),pt(ot),C.blending===Zs&&C.transparent===!1?lt(ns):lt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;a.setTest(dt),dt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Qt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function Gt(C){C!==Hu?(ct(i.CULL_FACE),C!==F&&(C===Tc?i.cullFace(i.BACK):C===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),F=C}function Pt(C){C!==N&&(Y&&i.lineWidth(C),N=C)}function Qt(C,Z,ot){C?(ct(i.POLYGON_OFFSET_FILL),(G!==Z||J!==ot)&&(G=Z,J=ot,o.getReversed()&&(Z=-Z,ot=-ot),i.polygonOffset(Z,ot))):St(i.POLYGON_OFFSET_FILL)}function $t(C){C?ct(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function he(C){C===void 0&&(C=i.TEXTURE0+nt-1),rt!==C&&(i.activeTexture(C),rt=C)}function O(C,Z,ot){ot===void 0&&(rt===null?ot=i.TEXTURE0+nt-1:ot=rt);let dt=xt[ot];dt===void 0&&(dt={type:void 0,texture:void 0},xt[ot]=dt),(dt.type!==C||dt.texture!==Z)&&(rt!==ot&&(i.activeTexture(ot),rt=ot),i.bindTexture(C,Z||mt[C]),dt.type=C,dt.texture=Z)}function re(){let C=xt[rt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function _t(){try{i.texSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function S(){try{i.texStorage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function q(){try{i.texImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function L(){try{i.texImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function P(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function X(C,Z){h[C]!==Z&&(i.pixelStorei(C,Z),h[C]=Z)}function W(C){et.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),et.copy(C))}function V(C){U.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),U.copy(C))}function k(C,Z){let ot=c.get(Z);ot===void 0&&(ot=new WeakMap,c.set(Z,ot));let dt=ot.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,dt,dt),ot.set(C,dt))}function it(C,Z,ot){let yt=c.get(Z).get(C);l[yt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ot),l[yt]=ot)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},rt=null,xt={},d={},l={},m=new WeakMap,p=[],_=null,x=!1,f=null,v=null,w=null,y=null,T=null,M=null,g=null,b=new Ut(0,0,0),I=0,A=!1,D=null,F=null,N=null,G=null,J=null,et.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:St,bindFramebuffer:zt,getBoundFramebuffer:Tt,drawBuffers:It,useProgram:Xt,setBlending:lt,setMaterial:vt,setFlipSided:pt,setCullFace:Gt,setLineWidth:Pt,setPolygonOffset:Qt,setScissorTest:$t,activeTexture:he,bindTexture:O,unbindTexture:re,compressedTexImage2D:jt,compressedTexImage3D:ye,texImage2D:q,texImage3D:L,pixelStorei:X,getParameter:P,updateUBOMapping:k,uniformBlockBinding:it,texStorage2D:R,texStorage3D:S,texSubImage2D:_t,texSubImage3D:Ae,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:W,viewport:V,reset:ut}}function a_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,u=new WeakMap,h=new Set,d,m=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,S){return x?new OffscreenCanvas(R,S):Ds("canvas")}function v(R,S,q){let L=1,P=Zt(R);if((P.width>q||P.height>q)&&(L=q/Math.max(P.width,P.height)),L<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(L*P.width),W=Math.floor(L*P.height);d===void 0&&(d=f(X,W));let V=S?f(X,W):d;return V.width=X,V.height=W,V.getContext("2d").drawImage(R,0,0,X,W),Wt("WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+X+"x"+W+")."),V}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),R;return R}function w(R){return R.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,q,L,P,X=!1){if(R!==null){if(i[R]!==void 0)return i[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W;L&&(W=t.get("EXT_texture_norm16"),W||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===i.RED&&(q===i.FLOAT&&(V=i.R32F),q===i.HALF_FLOAT&&(V=i.R16F),q===i.UNSIGNED_BYTE&&(V=i.R8),q===i.UNSIGNED_SHORT&&W&&(V=W.R16_EXT),q===i.SHORT&&W&&(V=W.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(V=i.R8UI),q===i.UNSIGNED_SHORT&&(V=i.R16UI),q===i.UNSIGNED_INT&&(V=i.R32UI),q===i.BYTE&&(V=i.R8I),q===i.SHORT&&(V=i.R16I),q===i.INT&&(V=i.R32I)),S===i.RG&&(q===i.FLOAT&&(V=i.RG32F),q===i.HALF_FLOAT&&(V=i.RG16F),q===i.UNSIGNED_BYTE&&(V=i.RG8),q===i.UNSIGNED_SHORT&&W&&(V=W.RG16_EXT),q===i.SHORT&&W&&(V=W.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(V=i.RG8UI),q===i.UNSIGNED_SHORT&&(V=i.RG16UI),q===i.UNSIGNED_INT&&(V=i.RG32UI),q===i.BYTE&&(V=i.RG8I),q===i.SHORT&&(V=i.RG16I),q===i.INT&&(V=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(V=i.RGB8UI),q===i.UNSIGNED_SHORT&&(V=i.RGB16UI),q===i.UNSIGNED_INT&&(V=i.RGB32UI),q===i.BYTE&&(V=i.RGB8I),q===i.SHORT&&(V=i.RGB16I),q===i.INT&&(V=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),q===i.UNSIGNED_INT&&(V=i.RGBA32UI),q===i.BYTE&&(V=i.RGBA8I),q===i.SHORT&&(V=i.RGBA16I),q===i.INT&&(V=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&W&&(V=W.RGB16_EXT),q===i.SHORT&&W&&(V=W.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),S===i.RGBA){let k=X?Sr:le.getTransfer(P);q===i.FLOAT&&(V=i.RGBA32F),q===i.HALF_FLOAT&&(V=i.RGBA16F),q===i.UNSIGNED_BYTE&&(V=k===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&W&&(V=W.RGBA16_EXT),q===i.SHORT&&W&&(V=W.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function g(R,S){let q;return R?S===null||S===yn||S===ss?q=i.DEPTH24_STENCIL8:S===rn?q=i.DEPTH32F_STENCIL8:S===Js&&(q=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yn||S===ss?q=i.DEPTH_COMPONENT24:S===rn?q=i.DEPTH_COMPONENT32F:S===Js&&(q=i.DEPTH_COMPONENT16),q}function b(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ie&&R.minFilter!==Je?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),_.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function D(R){N(R.target)}function F(R){G(R.target)}function N(R){R.removeEventListener("dispose",D),A(R),nt(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function G(R){R.removeEventListener("dispose",F),A(R),st(R)}function J(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):N(S))}p.clear(),h.clear()}function nt(R){let S=n.get(R);if(S.__webglInit===void 0)return;let q=R.source,L=m.get(q);if(L){let P=L[S.__cacheKey];P.usedTimes--,P.usedTimes===0&&Y(R),Object.keys(L).length===0&&m.delete(q)}n.remove(R)}function Y(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let q=R.source,L=m.get(q);delete L[S.__cacheKey],o.memory.textures--}function st(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&N(q),R.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(S.__webglFramebuffer[P]))for(let X=0;X<S.__webglFramebuffer[P].length;X++)i.deleteFramebuffer(S.__webglFramebuffer[P][X]);else i.deleteFramebuffer(S.__webglFramebuffer[P]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[P])}else{if(Array.isArray(S.__webglFramebuffer))for(let P=0;P<S.__webglFramebuffer.length;P++)i.deleteFramebuffer(S.__webglFramebuffer[P]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let P=0;P<S.__webglColorRenderbuffer.length;P++)S.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[P]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let L=R.textures;for(let P=0,X=L.length;P<X;P++){let W=n.get(L[P]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(L[P])}n.remove(R)}let j=0;function rt(){j=0}function xt(){return j}function wt(R){j=R}function kt(){let R=j;return R>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function et(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function U(R,S){let q=n.get(R);if(R.isVideoTexture&&Ae(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let L=R.image;if(L===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function at(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){lt(q,R,S);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function mt(R,S){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){lt(q,R,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function ct(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){vt(q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let St={[Mi]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},zt={[Ie]:i.NEAREST,[Da]:i.NEAREST_MIPMAP_NEAREST,[Hc]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[hd]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Tt={[pd]:i.NEVER,[Jc]:i.ALWAYS,[md]:i.LESS,[Yc]:i.LEQUAL,[gd]:i.EQUAL,[Zc]:i.GEQUAL,[xd]:i.GREATER,[vd]:i.NOTEQUAL};function It(R,S){let q=S.magFilter,L=S.minFilter;if(S.type===rn&&S.format!==Jn&&S.format!==jn&&t.has("OES_texture_float_linear")===!1&&((q!==Ie||L!==Ie&&L!==Da)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ie,L=L!==Ie&&L!==Je&&S.mipmaps.length>0?Da:Ie),i.texParameteri(R,i.TEXTURE_WRAP_S,St[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,St[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,St[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,zt[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,zt[L]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ie||S.minFilter!==Hc&&S.minFilter!==Gn||S.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),I(S));let L=S.source,P=m.get(L);P===void 0&&(P={},m.set(L,P));let X=et(S);if(X!==R.__cacheKey){P[X]===void 0&&(P[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),P[X].usedTimes++;let W=P[R.__cacheKey];W!==void 0&&(P[R.__cacheKey].usedTimes--,W.usedTimes===0&&Y(S)),R.__cacheKey=X,R.__webglTexture=P[X].texture}return q}function H(R,S,q){return Math.floor(Math.floor(R/q)/S)}function ht(R,S,q,L){let X=R.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,L,S.data);else{X.sort((ut,C)=>ut.start-C.start);let W=0;for(let ut=1;ut<X.length;ut++){let C=X[W],Z=X[ut],ot=C.start+C.count,dt=H(Z.start,S.width,4),yt=H(C.start,S.width,4);Z.start<=ot+1&&dt===yt&&H(Z.start+Z.count-1,S.width,4)===dt?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++W,X[W]=Z)}X.length=W+1;let V=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),it=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,C=X.length;ut<C;ut++){let Z=X[ut],ot=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),yt=ot%S.width,Mt=Math.floor(ot/S.width),Ot=dt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,Ot,ft,q,L,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function lt(R,S,q){let L=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=i.TEXTURE_3D);let P=Xt(R,S),X=S.source;e.bindTexture(L,R.__webglTexture,i.TEXTURE0+q);let W=n.get(X);if(X.version!==W.__version||P===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=le.getPrimaries(le.workingColorSpace),ee=S.colorSpace===hi?null:le.getPrimaries(S.colorSpace),Bt=S.colorSpace===hi||ft===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let k=v(S.image,!1,s.maxTextureSize);k=Ht(S,k);let it=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),C=M(S.internalFormat,it,ut,S.normalized,S.colorSpace,S.isVideoTexture);It(L,S);let Z,ot=S.mipmaps,dt=S.isVideoTexture!==!0,yt=W.__version===void 0||P===!0,Mt=X.dataReady,Ot=b(S,k);if(S.isDepthTexture)C=g(S.format===jn,S.type),yt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,C,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,it,ut,null));else if(S.isDataTexture)if(ot.length>0){dt&&yt&&e.texStorage2D(i.TEXTURE_2D,Ot,C,ot[0].width,ot[0].height);for(let ft=0,ee=ot.length;ft<ee;ft++)Z=ot[ft],dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,it,ut,Z.data):e.texImage2D(i.TEXTURE_2D,ft,C,Z.width,Z.height,0,it,ut,Z.data);S.generateMipmaps=!1}else dt?(yt&&e.texStorage2D(i.TEXTURE_2D,Ot,C,k.width,k.height),Mt&&ht(S,k,it,ut)):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,it,ut,k.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){dt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,C,ot[0].width,ot[0].height,k.depth);for(let ft=0,ee=ot.length;ft<ee;ft++)if(Z=ot[ft],S.format!==Cn)if(it!==null)if(dt){if(Mt)if(S.layerUpdates.size>0){let Bt=ih(Z.width,Z.height,S.format,S.type);for(let At of S.layerUpdates){let ne=Z.data.subarray(At*Bt/Z.data.BYTES_PER_ELEMENT,(At+1)*Bt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,Z.width,Z.height,1,it,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,k.depth,it,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,C,Z.width,Z.height,k.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Z.width,Z.height,k.depth,it,ut,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,C,Z.width,Z.height,k.depth,0,it,ut,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{dt&&yt&&e.texStorage2D(i.TEXTURE_2D,Ot,C,ot[0].width,ot[0].height);for(let ft=0,ee=ot.length;ft<ee;ft++)Z=ot[ft],S.format!==Cn?it!==null?dt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,it,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,C,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Z.width,Z.height,it,ut,Z.data):e.texImage2D(i.TEXTURE_2D,ft,C,Z.width,Z.height,0,it,ut,Z.data)}else if(S.isDataArrayTexture)if(dt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,C,k.width,k.height,k.depth),Mt)if(S.layerUpdates.size>0){let ft=ih(k.width,k.height,S.format,S.type);for(let ee of S.layerUpdates){let Bt=k.data.subarray(ee*ft/k.data.BYTES_PER_ELEMENT,(ee+1)*ft/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,k.width,k.height,1,it,ut,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,it,ut,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,k.width,k.height,k.depth,0,it,ut,k.data);else if(S.isData3DTexture)dt?(yt&&e.texStorage3D(i.TEXTURE_3D,Ot,C,k.width,k.height,k.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,it,ut,k.data)):e.texImage3D(i.TEXTURE_3D,0,C,k.width,k.height,k.depth,0,it,ut,k.data);else if(S.isFramebufferTexture){if(yt)if(dt)e.texStorage2D(i.TEXTURE_2D,Ot,C,k.width,k.height);else{let ft=k.width,ee=k.height;for(let Bt=0;Bt<Ot;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,C,ft,ee,0,it,ut,null),ft>>=1,ee>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==ft){ft.appendChild(k),h.add(S),ft.onpaint=ne=>{let Oe=ne.changedElements;for(let Pn of h)Oe.includes(Pn.image)&&(Pn.needsUpdate=!0)},ft.requestPaint();return}let ee;try{ee=ft.getElementImageDefaultSize(k)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ft.requestPaint();return}let Bt=Math.ceil(ee.width),At=Math.ceil(ee.height);if(Bt===0||At===0)return;(yt||R.__width!==Bt||R.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:Bt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(dt&&yt){let ft=Zt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Ot,C,ft.width,ft.height)}for(let ft=0,ee=ot.length;ft<ee;ft++)Z=ot[ft],dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it,ut,Z):e.texImage2D(i.TEXTURE_2D,ft,C,it,ut,Z);S.generateMipmaps=!1}else if(dt){if(yt){let ft=Zt(k);e.texStorage2D(i.TEXTURE_2D,Ot,C,ft.width,ft.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,ut,k)}else e.texImage2D(i.TEXTURE_2D,0,C,it,ut,k);w(S)&&S.mipmapsAutoUpdate===!0&&y(L),W.__version=X.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,q){if(S.image.length!==6)return;let L=Xt(R,S),P=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let X=n.get(P);if(P.version!==X.__version||L===!0){e.activeTexture(i.TEXTURE0+q);let W=le.getPrimaries(le.workingColorSpace),V=S.colorSpace===hi?null:le.getPrimaries(S.colorSpace),k=S.colorSpace===hi||W===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let it=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,C=[];for(let At=0;At<6;At++)!it&&!ut?C[At]=v(S.image[At],!0,s.maxCubemapSize):C[At]=ut?S.image[At].image:S.image[At],C[At]=Ht(S,C[At]);let Z=C[0],ot=r.convert(S.format,S.colorSpace),dt=r.convert(S.type),yt=M(S.internalFormat,ot,dt,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,Ot=X.__version===void 0||L===!0,ft=P.dataReady,ee=b(S,Z);It(i.TEXTURE_CUBE_MAP,S);let Bt;if(S.isDepthTexture){if(yt=g(S.format===jn,S.type),Ot)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,Z.width,Z.height,0,ot,dt,null)}else if(it){Mt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,yt,Z.width,Z.height);for(let At=0;At<6;At++){Bt=C[At].mipmaps;for(let ne=0;ne<Bt.length;ne++){let Oe=Bt[ne];S.format!==Cn?ot!==null?Mt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,0,0,Oe.width,Oe.height,ot,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,yt,Oe.width,Oe.height,0,Oe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,0,0,Oe.width,Oe.height,ot,dt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,yt,Oe.width,Oe.height,0,ot,dt,Oe.data)}}}else{if(Bt=S.mipmaps,Mt&&Ot){Bt.length>0&&ee++;let At=Zt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,yt,At.width,At.height)}for(let At=0;At<6;At++)if(ut){Mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,C[At].width,C[At].height,ot,dt,C[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,C[At].width,C[At].height,0,ot,dt,C[At].data);for(let ne=0;ne<Bt.length;ne++){let Pn=Bt[ne].image[At].image;Mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,0,0,Pn.width,Pn.height,ot,dt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,yt,Pn.width,Pn.height,0,ot,dt,Pn.data)}}else{Mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ot,dt,C[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,ot,dt,C[At]);for(let ne=0;ne<Bt.length;ne++){let Oe=Bt[ne];Mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,0,0,ot,dt,Oe.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,yt,ot,dt,Oe.image[At])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),X.__version=P.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pt(R,S,q,L,P,X){let W=r.convert(q.format,q.colorSpace),V=r.convert(q.type),k=M(q.internalFormat,W,V,q.normalized,q.colorSpace),it=n.get(S),ut=n.get(q);if(ut.__renderTarget=S,!it.__hasExternalTextures){let C=Math.max(1,S.width>>X),Z=Math.max(1,S.height>>X);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?e.texImage3D(P,X,k,C,Z,S.depth,0,W,V,null):e.texImage2D(P,X,k,C,Z,0,W,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,P,ut.__webglTexture,0,ye(S)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,P,ut.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let L=S.depthTexture,P=L&&L.isDepthTexture?L.type:null,X=g(S.stencilBuffer,P),W=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(S),X,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(S),X,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,X,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,R)}else{let L=S.textures;for(let P=0;P<L.length;P++){let X=L[P],W=r.convert(X.format,X.colorSpace),V=r.convert(X.type),k=M(X.internalFormat,W,V,X.normalized,X.colorSpace);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(S),k,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(S),k,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,k,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(R,S,q){let L=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let P=n.get(S.depthTexture);P.__renderTarget=S;let X=L?S.depthTexture.image[0]:S.depthTexture.image;(!P.__webglTexture||X.width!==S.width||X.height!==S.height)&&(X.width=S.width,X.height=S.height,S.depthTexture.needsUpdate=!0),L?ct(S.depthTexture,0):U(S.depthTexture,0);let W=P.__webglTexture,V=ye(S),k=L?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,it=S.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Jn)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,k,W,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,it,k,W,0);else if(S.depthTexture.format===jn)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,k,W,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,it,k,W,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(R){let S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let L=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let P=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",P)};L.addEventListener("dispose",P),S.__depthDisposeCallback=P}S.__boundDepthTexture=L}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let L=0;L<6;L++)Pt(S.__webglFramebuffer[L],R,L);else R.texture.mipmaps.length>0?Pt(S.__webglFramebuffer[0],R,0):Pt(S.__webglFramebuffer,R,0);else if(q){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=i.createRenderbuffer(),Gt(S.__webglDepthbuffer[L],R,!1);else{let P=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,X)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Gt(S.__webglDepthbuffer,R,!1);else{let P=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(R,S,q){let L=n.get(R);S!==void 0&&pt(L.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Qt(R)}function he(R){let S=R.texture,q=n.get(R),L=n.get(S);R.addEventListener("dispose",F),I(R);let P=R.textures,X=R.isWebGLCubeRenderTarget===!0,W=P.length>1;if(W||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=S.version,o.memory.textures++),X){q.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){q.__webglFramebuffer[V]=[];for(let k=0;k<S.mipmaps.length;k++)q.__webglFramebuffer[V][k]=i.createFramebuffer()}else q.__webglFramebuffer[V]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)q.__webglFramebuffer[V]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(W)for(let V=0,k=P.length;V<k;V++){let it=n.get(P[V]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_t(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let V=0;V<P.length;V++){let k=P[V];q.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let it=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),C=M(k.internalFormat,it,ut,k.normalized,k.colorSpace,R.isXRRenderTarget===!0),Z=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,q.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),It(i.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let k=0;k<S.mipmaps.length;k++)pt(q.__webglFramebuffer[V][k],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,k);else pt(q.__webglFramebuffer[V],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(W){for(let V=0,k=P.length;V<k;V++){let it=P[V],ut=n.get(it),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,ut.__webglTexture),It(C,it),pt(q.__webglFramebuffer,R,it,i.COLOR_ATTACHMENT0+V,C,0),w(it)&&y(C)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,L.__webglTexture),It(V,S),S.mipmaps.length>0)for(let k=0;k<S.mipmaps.length;k++)pt(q.__webglFramebuffer[k],R,S,i.COLOR_ATTACHMENT0,V,k);else pt(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,V,0);w(S)?y(V):S.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Qt(R)}function O(R){let S=R.textures;for(let q=0,L=S.length;q<L;q++){let P=S[q];if(w(P)&&P.mipmapsAutoUpdate===!0){let X=T(R),W=n.get(P).__webglTexture;e.bindTexture(X,W),y(X),e.unbindTexture()}}}let re=[];function jt(R){if(R.samples>0){if(_t(R)===!1){let S=R.textures,q=R.width,L=R.height,P=i.COLOR_BUFFER_BIT,X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(R),V=S.length>1;if(V)for(let it=0;it<S.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let it=0;it<S.length;it++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let ut=n.get(S[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,q,L,0,0,q,L,P,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+it),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&re.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let it=0;it<S.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let ut=n.get(S[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ht(R,S){let q=R.colorSpace,L=R.format,P=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ki&&q!==hi&&(le.getTransfer(q)===xe?(L!==Cn||P!==un)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",q)),S}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=rt,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=U,this.setTexture2DArray=at,this.setTexture3D=mt,this.setTextureCube=ct,this.rebindTextures=$t,this.setupRenderTarget=he,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_t,this.dispose=J}function l_(i,t){function e(n,s=hi){let r,o=le.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===za)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Qr||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Za)return r.COMPRESSED_R11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Qa||n===ja||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===jr||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function d_(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,th(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,v,w,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),h(x,f)):f.isMeshPhongMaterial?(r(x,f),u(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),d(x,f),f.isMeshPhysicalMaterial&&m(x,f,y)):f.isMeshMatcapMaterial?(r(x,f),p(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),_(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?l(x,f,v,w):f.isSpriteMaterial?c(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===$e&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===$e&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let v=t.get(f),w=v.envMap,y=v.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(df),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,v,w){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*v,x.scale.value=w*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function h(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function d(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function m(x,f,v){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,f){f.matcap&&(x.matcap.value=f.matcap)}function _(x,f){let v=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,w){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",x));let T=w.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,g=y.length;M<g;M++){let b=y[M];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)u(b[I],M,I,T);else u(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,w,y,T){if(d(v,w,y,T)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let A=g[I],D=_(A,!0);h(A,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function d(v,w,y,T){let M=v.value,g=w+"_"+y;if(Array.isArray(M)){T[g]===void 0&&(T[g]=[]);let b=T[g],I=!1;for(let A=0;A<M.length;A++)m(M[A],b,A)===!0&&(I=!0);return I}return m(M,T,g)}function m(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,T=16;for(let g=0,b=w.length;g<b;g++){let I=Array.isArray(w[g])?w[g]:[w[g]];for(let A=0,D=I.length;A<D;A++){let F=I[A],N=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(w[g])||Array.isArray(F.value),J=y;for(let Y=0,st=N.length;Y<st;Y++){let j=N[Y],rt=_(j,G),xt=y%T,wt=xt%rt.boundary,kt=xt+wt;y+=wt,kt!==0&&T-kt<rt.storage&&(y+=T-kt),Y===0&&(J=y),y+=rt.storage}let nt=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new nt((y-J)/Float32Array.BYTES_PER_ELEMENT),F.__offset=J}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(v){let w=v.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:f}}function m_(){return ti===null&&(ti=new bi(p_,16,16,Fi,Ke),ti.name="DFG_LUT",ti.minFilter=Je,ti.magFilter=Je,ti.wrapS=cn,ti.wrapT=cn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Cm,Pm,Im,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,Hm,km,Gm,Vm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,Qm,jm,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,y0,M0,S0,b0,E0,w0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,H0,k0,G0,V0,W0,X0,q0,Y0,Z0,J0,$0,K0,Q0,j0,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,vg,_g,yg,Mg,Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,Hg,kg,Gg,Vg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,Qg,jg,tx,ex,nx,ix,sx,rx,ox,ax,te,os,yl,lx,Fd,cx,ah,Rt,ei,vl,ux,nf,Od,xx,vx,sf,rf,_x,yx,Mx,as,Lx,of,af,lf,cf,hf,uf,Bd,zd,Hd,kd,Gd,lh,ch,hh,rh,$s,Mv,Sv,Xd,Tv,_l,Lv,Nv,Fv,Bv,Hv,Vv,dh,fh,Kv,e_,n_,i_,s_,tf,no,oh,c_,h_,ph,mh,u_,df,p_,ti,Sl,ui=Wi(()=>{sh();sh();Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,T0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,A0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,fg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$g=`#define PHONG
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
}`,Kg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,tx=`#define TOON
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
}`,ex=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Im,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Hm,bsdfs:km,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Km,common:Qm,defaultnormal_vertex:jm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:v0,lights_pars_begin:_0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:k0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:$0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:dg,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:vg,specularmap_pars_fragment:_g,tonemapping_fragment:yg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:bg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:Tg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Pg,backgroundCube_frag:Ig,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distance_vert:Fg,distance_frag:Og,equirect_vert:Bg,equirect_frag:zg,linedashed_vert:Hg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:$g,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:jg,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},os=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ns});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Je),new Di(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Di(1,10,null),this._boxMesh=new Nt(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};lx=256,Fd=256,cx=512,ah=class{constructor(t){this._cubeMapGenerator=new yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(eo(6/r),16),lx),a=Math.min(2*o,Fd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ml(o,!1,!1),n.texture.minFilter=Je);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ci||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(eo(s),Fd),cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ei={basic:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:on([Rt.common,Rt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:on([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};vl={r:0,b:0,g:0},ux=new qt,nf=new Kt;nf.set(-1,0,0,0,1,0,0,0,1);Od=256,xx=3,vx=20,sf=256,rf=16,_x=3,yx=new z,Mx=new Ut,as=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Mx));let x=new Di(n,s,u);return x.position.copy(a),x.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Od,eo(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Ui?this._setSize(t.image.length===0?Od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ml(t,!1,!1),n=Math.log2(t)-xx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=bx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_x)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Lx={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};of=new sn,af=new Hn(1,1),lf=new Cr(1),cf=new br,hf=new ua,uf=new Rr,Bd=[],zd=[],Hd=new Float32Array(16),kd=new Float32Array(9),Gd=new Float32Array(4);lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_v(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;$s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Mv=37297,Sv=0;Xd=new Kt;Tv={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};_l=new z;Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Fv={[es]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};Bv={[Ui]:"ENVMAP_MODE_REFRACTION"};Hv={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};Vv=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};Kv=0;e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],s_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],tf=new qt,no=new z,oh=new z;c_=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,p=null,_=typeof XRWebGLBinding<"u",x=new ph,f={},v=e.getContextAttributes(),w=null,y=null,T=[],M=[],g=new gt,b=null,I=null,A=new Ze;A.viewport=new ce;let D=new Ze;D.viewport=new ce;let F=[A,D],N=new La,G=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let U=T[et];return U===void 0&&(U=new Fs,T[et]=U),U.getTargetRaySpace()},this.getControllerGrip=function(et){let U=T[et];return U===void 0&&(U=new Fs,T[et]=U),U.getGripSpace()},this.getHand=function(et){let U=T[et];return U===void 0&&(U=new Fs,T[et]=U),U.getHandSpace()};function nt(et){let U=M.indexOf(et.inputSource);if(U===-1)return;let at=T[U];at!==void 0&&(at.update(et.inputSource,et.frame,c||o),at.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",st);for(let et=0;et<T.length;et++){let U=M[et];U!==null&&(M[et]=null,T[et].disconnect(U))}G=null,J=null,x.reset();for(let et in f)delete f[et];if(t.setRenderTarget(w),m=null,d=null,h=null,s=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,mt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?jn:Jn,mt=v.stencil?ss:yn);let St={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ue(d.textureWidth,d.textureHeight,{format:Cn,type:un,depthTexture:new Hn(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ue(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(et){for(let U=0;U<et.removed.length;U++){let at=et.removed[U],mt=M.indexOf(at);mt>=0&&(M[mt]=null,T[mt].disconnect(at))}for(let U=0;U<et.added.length;U++){let at=et.added[U],mt=M.indexOf(at);if(mt===-1){for(let St=0;St<T.length;St++)if(St>=M.length){M.push(at),mt=St;break}else if(M[St]===null){M[St]=at,mt=St;break}if(mt===-1)break}let ct=T[mt];ct&&ct.connect(at)}}function j(et,U){U===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(U.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let U=et.near,at=et.far;x.texture!==null&&(x.depthNear>0&&(U=x.depthNear),x.depthFar>0&&(at=x.depthFar)),N.near=D.near=A.near=U,N.far=D.far=A.far=at,(G!==N.near||J!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,J=N.far),N.layers.mask=et.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let mt=et.parent,ct=N.cameras;j(N,mt);for(let St=0;St<ct.length;St++)j(ct[St],mt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),rt(et,N,mt)};function rt(et,U,at){at===null?et.matrix.copy(U.matrixWorld):(et.matrix.copy(at.matrixWorld),et.matrix.invert(),et.matrix.multiply(U.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(U.projectionMatrix),et.projectionMatrixInverse.copy(U.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Qi*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(et){return f[et]};let xt=null;function wt(et,U){if(u=U.getViewerPose(c||o),p=U,u!==null){let at=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let mt=!1;at.length!==N.cameras.length&&(N.cameras.length=0,mt=!0);for(let Tt=0;Tt<at.length;Tt++){let It=at[Tt],Xt=null;if(m!==null)Xt=m.getViewport(It);else{let ht=h.getViewSubImage(d,It);Xt=ht.viewport,Tt===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let H=F[Tt];H===void 0&&(H=new Ze,H.layers.enable(Tt),H.viewport=new ce,F[Tt]=H),H.matrix.fromArray(It.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(It.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Tt===0&&(N.matrix.copy(H.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),mt===!0&&N.cameras.push(H)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Tt=h.getDepthInformation(at[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(Tt,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Tt=0;Tt<at.length;Tt++){let It=at[Tt].camera;if(It){let Xt=f[It];Xt||(Xt=new Pr,f[It]=Xt);let H=h.getCameraImage(It);Xt.sourceTexture=H}}}}for(let at=0;at<T.length;at++){let mt=M[at],ct=T[at];mt!==null&&ct!==void 0&&ct.update(mt,U,c||o)}xt&&xt(et,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),p=null}let kt=new ef;kt.setAnimationLoop(wt),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}},u_=new qt,df=new Kt;df.set(-1,0,0,0,1,0,0,0,1);p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;Sl=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=m,x=new Set([Ha,za,Ba]),f=new Set([un,yn,Js,ss,Ua,Fa]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,g=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,F=null,N=null,G=null,J=null;this._outputColorSpace=ze;let nt=0,Y=0,st=null,j=-1,rt=null,xt=new ce,wt=new ce,kt=null,et=new Ut(0),U=0,at=e.width,mt=e.height,ct=1,St=null,zt=null,Tt=new ce(0,0,at,mt),It=new ce(0,0,at,mt),Xt=!1,H=new Ti,ht=new da,lt=!1,vt=!1,pt=new qt,Gt=new z,Pt=new ce,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function he(){return st===null?ct:1}let O=n;function re(E,B){return e.getContext(E,B)}let jt,ye,_t,Ae,Ht,Zt,R,S,q,L,P,X,W,V,k,it,ut,C,Z,ot,dt,yt,Mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let B="webgl2";if(O=re(B,E),O===null)throw re(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Yt("WebGLRenderer: "+E.message),E}function Ot(){jt=new Tx(O),jt.init(),dt=new l_(O,jt),ye=new mx(O,jt,t,dt),_t=new o_(O,jt),ye.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),N=O.createFramebuffer(),G=O.createFramebuffer(),J=O.createFramebuffer(),Ae=new Cx(O),Ht=new qv,Zt=new a_(O,jt,_t,Ht,ye,dt,Ae),R=new wx(A),S=new Rm(O),yt=new fx(O,S),q=new Ax(O,S,Ae,yt),L=new Ix(O,q,S,yt,Ae),C=new Px(O,ye,Zt),k=new gx(Ht),P=new Xv(A,R,jt,ye,yt,k),X=new d_(A,Ht),W=new Zv,V=new t_(jt),ut=new dx(A,R,_t,L,p,l),it=new r_(A,L,ye),Mt=new f_(O,Ae,ye,_t),Z=new px(O,jt,Ae),ot=new Rx(O,jt,Ae),Ae.programs=P.programs,A.capabilities=ye,A.extensions=jt,A.properties=Ht,A.renderLists=W,A.shadowMap=it,A.state=_t,A.info=Ae}_!==un&&(I=new Dx(_,e.width,e.height,a,s,r));let ft=new mh(A,O);this.xr=ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=jt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=jt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E===void 0||E===ct||(ct=E,this.setSize(at,mt,!1))},this.getSize=function(E){return E.set(at,mt)},this.setSize=function(E,B,tt=!0){if(ft.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,mt=B,e.width=Math.floor(E*ct),e.height=Math.floor(B*ct),tt===!0&&(e.style.width=E+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(at*ct,mt*ct).floor()},this.setDrawingBufferSize=function(E,B,tt){at=E,mt=B,ct=tt,e.width=Math.floor(E*tt),e.height=Math.floor(B*tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===un){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(xt)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,B,tt,$){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,B,tt,$),_t.viewport(xt.copy(Tt).multiplyScalar(he()).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,B,tt,$){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,B,tt,$),_t.scissor(wt.copy(It).multiplyScalar(he()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){_t.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){zt=E},this.getClearColor=function(E){return E.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,tt=!0){let $=0;if(E){let Q=!1;if(st!==null){let bt=st.texture.format;Q=x.has(bt)}if(Q){let bt=st.texture.type,Lt=f.has(bt),Et=ut.getClearColor(),Ct=ut.getClearAlpha(),Vt=Et.r,Jt=Et.g,ae=Et.b;Lt?(v[0]=Vt,v[1]=Jt,v[2]=ae,v[3]=Ct,O.clearBufferuiv(O.COLOR,0,v)):(w[0]=Vt,w[1]=Jt,w[2]=ae,w[3]=Ct,O.clearBufferiv(O.COLOR,0,w))}else $|=O.COLOR_BUFFER_BIT}B&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),I!==null&&I.dispose(),ut.dispose(),W.dispose(),V.dispose(),Zt.dispose(),Ht.dispose(),R.dispose(),L.dispose(),q.dispose(),yt.dispose(),Mt.dispose(),P.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",kh),ft.removeEventListener("sessionend",Gh),ki.stop()};function ee(E){E.preventDefault(),$c("WebGLRenderer: Context Lost."),D=!0}function Bt(){$c("WebGLRenderer: Context Restored."),D=!1;let E=Ae.autoReset,B=it.enabled,tt=it.autoUpdate,$=it.needsUpdate,Q=it.type;Ot(),Ae.autoReset=E,it.enabled=B,it.autoUpdate=tt,it.needsUpdate=$,it.type=Q}function At(E){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let B=E.target;B.removeEventListener("dispose",ne),Oe(B)}function Oe(E){Pn(E),Ht.remove(E)}function Pn(E){let B=Ht.get(E).programs;B!==void 0&&(B.forEach(function(tt){P.releaseProgram(tt)}),(E.isShaderMaterial||E.isNodeMaterial)&&P.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,tt,$,Q,bt){B===null&&(B=Qt);let Lt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Et=qf(E,B,tt,$,Q);_t.setMaterial($,Lt);let Ct=tt.index,Vt=1;if($.wireframe===!0){if(Ct=q.getWireframeAttribute(tt),Ct===void 0)return;Vt=2}let Jt=tt.drawRange,ae=tt.attributes.position,Ft=Jt.start*Vt,se=(Jt.start+Jt.count)*Vt;bt!==null&&(Ft=Math.max(Ft,bt.start*Vt),se=Math.min(se,(bt.start+bt.count)*Vt)),Ct!==null?(Ft=Math.max(Ft,0),se=Math.min(se,Ct.count)):ae!=null&&(Ft=Math.max(Ft,0),se=Math.min(se,ae.count));let Le=se-Ft;if(Le<0||Le===1/0)return;yt.setup(Q,$,Et,tt,Ct);let Ee,be=Z;if(Ct!==null&&(Ee=S.get(Ct),be=ot,be.setIndex(Ee)),Q.isMesh)$.wireframe===!0?(_t.setLineWidth($.wireframeLinewidth*he()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(Q.isLine){let je=$.linewidth;je===void 0&&(je=1),_t.setLineWidth(je*he()),Q.isLineSegments?be.setMode(O.LINES):Q.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else Q.isPoints?be.setMode(O.POINTS):Q.isSprite&&be.setMode(O.TRIANGLES);if(Q.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))be.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let je=Q._multiDrawStarts,Dt=Q._multiDrawCounts,an=Q._multiDrawCount,pe=Ct?S.get(Ct).bytesPerElement:1,Gi=Ht.get($).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)Gi.setValue(O,"_gl_DrawID",tn),be.render(je[tn]/pe,Dt[tn])}else if(Q.isInstancedMesh)be.renderInstances(Ft,Le,Q.count);else if(tt.isInstancedBufferGeometry){let je=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Dt=Math.min(tt.instanceCount,je);be.renderInstances(Ft,Le,Dt)}else be.render(Ft,Le)};function Hh(E,B,tt,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),lt===!0&&k.setState(E,tt,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,ar(E,B,$),E.side=Ni,E.needsUpdate=!0,ar(E,B,$),E.side=Ne):ar(E,B,$)}this.compile=function(E,B,tt=null){tt===null&&(tt=E),F!==null&&F.renderStart(E,B,tt),M=V.get(tt),M.init(B),b.push(M),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),E!==tt&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),vt=this.localClippingEnabled,lt=k.init(this.clippingPlanes,vt),lt===!0&&k.setGlobalState(this.clippingPlanes,B),F!==null&&it.render(M.state.shadowsArray,tt,B);let $=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let bt=Q.material;if(bt)if(Array.isArray(bt))for(let Lt=0;Lt<bt.length;Lt++){let Et=bt[Lt];Hh(Et,tt,B,Q),$.add(Et)}else Hh(bt,tt,B,Q),$.add(bt)}),M=b.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,B,tt=null){let $=this.compile(E,B,tt);return new Promise(Q=>{function bt(){if($.forEach(function(Lt){let Ct=Ht.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&$.delete(Lt)}),$.size===0){Q(E);return}setTimeout(bt,10)}jt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ol=null;function Wf(E){Ol&&Ol(E)}function kh(){ki.stop()}function Gh(){ki.start()}let ki=new ef;ki.setAnimationLoop(Wf),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(E){Ol=E,ft.setAnimationLoop(E),E===null?ki.stop():ki.start()},ft.addEventListener("sessionstart",kh),ft.addEventListener("sessionend",Gh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,B);let tt=ft.enabled===!0&&ft.isPresenting===!0,$=I!==null&&(st===null||tt)&&I.begin(A,st);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,st),M=V.get(E,b.length),M.init(B),M.state.textureUnits=Zt.getTextureUnits(),b.push(M),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):H.setFromProjectionMatrix(pt,En,B.reversedDepth),vt=this.localClippingEnabled,lt=k.init(this.clippingPlanes,vt),T=W.get(E,g.length),T.init(),g.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&Bl(Lt,B,-1/0,A.sortObjects)}Bl(E,B,0,A.sortObjects),T.finish(),F!==null&&F.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(St,zt),$t=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,$t&&ut.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&k.beginShadows();let Q=M.state.shadowsArray;if(it.render(Q,E,B),lt===!0&&k.endShadows(),($&&I.hasRenderPass())===!1){let Lt=T.opaque,Et=T.transmissive;if(M.setupLights(),B.isArrayCamera){let Ct=B.cameras;if(Et.length>0)for(let Vt=0,Jt=Ct.length;Vt<Jt;Vt++){let ae=Ct[Vt];Wh(Lt,Et,E,ae)}$t&&ut.render(E);for(let Vt=0,Jt=Ct.length;Vt<Jt;Vt++){let ae=Ct[Vt];Vh(T,E,ae,ae.viewport)}}else Et.length>0&&Wh(Lt,Et,E,B),$t&&ut.render(E),Vh(T,E,B)}st!==null&&Y===0&&(Zt.updateMultisampleRenderTarget(st),Zt.updateRenderTargetMipmap(st)),$&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),yt.resetDefaultState(),j=-1,rt=null,b.pop(),b.length>0?(M=b[b.length-1],Zt.setTextureUnits(M.state.textureUnits),lt===!0&&k.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,F!==null&&F.renderEnd()};function Bl(E,B,tt,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Lt=B.isArrayCamera?ht:H;if(!E.frustumCulled||E.intersectsFrustum(Lt)){$&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);let Et=L.update(E),Ct=E.material;Ct.visible&&T.push(E,Et,Ct,tt,Pt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Lt=B.isArrayCamera?ht:H;if(!E.frustumCulled||E.intersectsFrustum(Lt)){let Et=L.update(E),Ct=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Pt.copy(Et.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(Ct)){let Vt=Et.groups;for(let Jt=0,ae=Vt.length;Jt<ae;Jt++){let Ft=Vt[Jt],se=Ct[Ft.materialIndex];se&&se.visible&&T.push(E,Et,se,tt,Pt.z,Ft,B)}}else Ct.visible&&T.push(E,Et,Ct,tt,Pt.z,null,B)}}}let bt=E.children;for(let Lt=0,Et=bt.length;Lt<Et;Lt++)Bl(bt[Lt],B,tt,$)}function Vh(E,B,tt,$){let{opaque:Q,transmissive:bt,transparent:Lt}=E;M.setupLightsView(tt),lt===!0&&k.setGlobalState(A.clippingPlanes,tt),$&&_t.viewport(xt.copy($)),Q.length>0&&vo(Q,B,tt),bt.length>0&&vo(bt,B,tt),Lt.length>0&&vo(Lt,B,tt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Wh(E,B,tt,$){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Ft=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Ue(1,1,{generateMipmaps:!0,type:Ft?Ke:un,minFilter:Gn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let bt=M.state.transmissionRenderTarget[$.id],Lt=$.viewport||xt;bt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Ct=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(et),U=A.getClearAlpha(),U<1&&A.setClearColor(16777215,.5),A.clear(),$t&&ut.render(tt);let Jt=A.toneMapping;A.toneMapping=Rn;let ae=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),lt===!0&&k.setGlobalState(A.clippingPlanes,$),vo(E,tt,$),Zt.updateMultisampleRenderTarget(bt),Zt.updateRenderTargetMipmap(bt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let se=0,Le=B.length;se<Le;se++){let Ee=B[se],{object:be,geometry:je,material:Dt,group:an}=Ee;if(Dt.side===Ne&&be.layers.test($.layers)){let pe=Dt.side;Dt.side=$e,Dt.needsUpdate=!0,Xh(be,tt,$,je,Dt,an),Dt.side=pe,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Zt.updateMultisampleRenderTarget(bt),Zt.updateRenderTargetMipmap(bt))}A.setRenderTarget(Et,Ct,Vt),A.setClearColor(et,U),ae!==void 0&&($.viewport=ae),A.toneMapping=Jt}function vo(E,B,tt){let $=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,bt=E.length;Q<bt;Q++){let Lt=E[Q],{object:Et,geometry:Ct,group:Vt}=Lt,Jt=Lt.material;Jt.allowOverride===!0&&$!==null&&(Jt=$),Et.layers.test(tt.layers)&&Xh(Et,B,tt,Ct,Jt,Vt)}}function Xh(E,B,tt,$,Q,bt){F!==null&&Q.isNodeMaterial&&F.setObject(E,Q),E.onBeforeRender(A,B,tt,$,Q,bt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(A,B,tt,$,E,bt),Q.transparent===!0&&Q.side===Ne&&Q.forceSinglePass===!1?(Q.side=$e,Q.needsUpdate=!0,A.renderBufferDirect(tt,B,$,Q,E,bt),Q.side=Ni,Q.needsUpdate=!0,A.renderBufferDirect(tt,B,$,Q,E,bt),Q.side=Ne):A.renderBufferDirect(tt,B,$,Q,E,bt),E.onAfterRender(A,B,tt,$,Q,bt)}function qh(E){let B=0;for(let tt of E)tt.texture!==null&&B++;return B}function ar(E,B,tt){B.isScene!==!0&&(B=Qt);let $=Ht.get(E),Q=M.state.lights,bt=M.state.shadowsArray,Lt=Q.state.version,Et=P.getParameters(E,Q.state,bt,B,tt,M.state.lightProbeGridArray),Ct=P.getProgramCacheKey(Et),Vt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=R.get(E.envMap||$.environment,Jt),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",ne),Vt=new Map,$.programs=Vt,$.programVariants=new Map);let ae=Vt.get(Ct);if(ae!==void 0){if($.currentProgram===ae&&$.lightsStateVersion===Lt)return Zh(E,Et),ae}else Et.uniforms=P.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,tt,Et),E.onBeforeCompile(Et,A),ae=P.acquireProgram(Et,Ct),Vt.set(Ct,ae),$.uniforms=Et.uniforms;let Ft=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=k.uniform),Zh(E,Et),$.needsLights=Zf(E),$.lightsStateVersion=Lt,$.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.sunLights.value=Q.state.sun,Ft.sunLightShadows.value=Q.state.sunShadow,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ft.sunShadowCascade.value=Q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=qh(M.state.lightProbeGridArray),$.currentProgram=ae,$.uniformsList=null,ae}function Xf(E,B,tt,$,Q){let bt=Ht.get(E),Lt=bt.currentProgram.id+","+$+","+Q,Et=bt.programVariants.get(Lt);return Et===void 0?(Et=ar(E,B,tt),bt.programVariants.set(Lt,Et)):(bt.currentProgram=Et,bt.uniformsList=null,bt.outputColorSpace=$,bt.toneMapping=Q),Et}function Yh(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=$s.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Zh(E,B){let tt=Ht.get(E);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function qf(E,B,tt,$,Q){B.isScene!==!0&&(B=Qt),Zt.resetTextureUnits();let bt=B.fog,Lt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,Et=st===null?A.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:le.workingColorSpace,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Vt=R.get($.envMap||Lt,Ct),Jt=$.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ae=!!tt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!tt.morphAttributes.position,se=!!tt.morphAttributes.normal,Le=!!tt.morphAttributes.color,Ee=Rn;$.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,je=be!==void 0?be.length:0,Dt=Ht.get($),an=M.state.lights;if(lt===!0&&(vt===!0||E!==rt)){let Re=E===rt&&$.id===j;k.setState($,E,Re)}let pe=!1,Gi=!1;$.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==an.state.version||Q.isBatchedMesh&&Dt.batching===!1||!Q.isBatchedMesh&&Dt.batching===!0||Q.isBatchedMesh&&Dt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Dt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Dt.instancing===!1||!Q.isInstancedMesh&&Dt.instancing===!0||Q.isSkinnedMesh&&Dt.skinning===!1||!Q.isSkinnedMesh&&Dt.skinning===!0||Q.isInstancedMesh&&Dt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Dt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Dt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Dt.instancingMorph===!1&&Q.morphTexture!==null||Dt.envMap!==Vt||$.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==k.numPlanes||Dt.numIntersection!==k.numIntersection)||Dt.vertexAlphas!==Jt||Dt.vertexTangents!==ae||Dt.morphTargets!==Ft||Dt.morphNormals!==se||Dt.morphColors!==Le||Dt.morphTargetsCount!==je||Dt.numLightProbeGrids!==qh(M.state.lightProbeGridArray)?pe=!0:(Dt.outputColorSpace!==Et||Dt.toneMapping!==Ee)&&(Gi=!0):(pe=!0,Dt.__version=$.version);let tn=Dt.currentProgram;(pe===!0||Gi===!0)&&(tn=Gi===!0?Xf($,B,Q,Et,Ee):ar($,B,Q),F&&$.isNodeMaterial&&F.onUpdateProgram($,tn,Dt));let _o=!1,gi=!1,Vi=!1,ue=tn.getUniforms(),Xe=Dt.uniforms;if(_t.useProgram(tn.program)&&(_o=!0,gi=!0,Vi=!0),$.id!==j&&(j=$.id,gi=!0),_o||rt!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",E.projectionMatrix),ue.setValue(O,"viewMatrix",E.matrixWorldInverse);let He=ue.map.cameraPosition;He!==void 0&&He.setValue(O,Gt.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ue.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),rt!==E&&(rt=E,gi=!0,Vi=!0)}if(Dt.needsLights&&(an.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",an.state.sunShadowMap,Zt),an.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,Zt),an.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",an.state.spotShadowMap,Zt),an.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",an.state.pointShadowMap,Zt)),Q.isSkinnedMesh){ue.setOptional(O,Q,"bindMatrix"),ue.setOptional(O,Q,"bindMatrixInverse");let Re=Q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(O,"boneTexture",Re.boneTexture,Zt))}Q.isBatchedMesh&&(ue.setOptional(O,Q,"batchingTexture"),ue.setValue(O,"batchingTexture",Q._matricesTexture,Zt),ue.setOptional(O,Q,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",Q._indirectTexture,Zt),ue.setOptional(O,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",Q._colorsTexture,Zt));let In=tt.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(Q,tt,tn),(gi||Dt.receiveShadow!==Q.receiveShadow)&&(Dt.receiveShadow=Q.receiveShadow,ue.setValue(O,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(Xe.envMapIntensity.value=B.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=m_()),gi){if(ue.setValue(O,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&Yf(Xe,Vi),bt&&$.fog===!0&&X.refreshFogUniforms(Xe,bt),X.refreshMaterialUniforms(Xe,$,ct,mt,M.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Re=y,He=0;for(let qn of M.state.lightProbeGridArray)qn.texture!==null&&(Re.textures[He]=qn.texture,Re.min[He]=qn.boundingBox.min,Re.max[He]=qn.boundingBox.max,Re.resolution[He]=qn.resolution,Re.intensity[He]=qn.intensity,He++);for(let qn in Re)Re[qn].length=He;Xe.probesSH.value=Re.textures,Xe.probesMin.value=Re.min,Xe.probesMax.value=Re.max,Xe.probesResolution.value=Re.resolution,Xe.probesIntensity.value=Re.intensity}$s.upload(O,Yh(Dt),Xe,Zt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($s.upload(O,Yh(Dt),Xe,Zt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ue.setValue(O,"center",Q.center),ue.setValue(O,"modelViewMatrix",Q.modelViewMatrix),ue.setValue(O,"normalMatrix",Q.normalMatrix),ue.setValue(O,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Re=$.uniformsGroups;for(let He=0,qn=Re.length;He<qn;He++){let $h=Re[He];Mt.update($h,tn),Mt.bind($h,tn)}}return tn}function Yf(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Zf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(E,B,tt){let $=Ht.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=B,Ht.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:tt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let tt=Ht.get(E);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,tt=0){st=E,nt=B,Y=tt;let $=null,Q=!1,bt=!1;if(E){let Et=Ht.get(E);if(Et.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,Et.__webglFramebuffer),xt.copy(E.viewport),wt.copy(E.scissor),kt=E.scissorTest,_t.viewport(xt),_t.scissor(wt),_t.setScissorTest(kt),j=-1;return}else if(Et.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(Et.__hasExternalTextures)Zt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(Et.__boundDepthTexture!==Jt){if(Jt!==null&&Ht.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Vt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?$=Vt[B][tt]:$=Vt[B],Q=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?$=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?$=Vt[tt]:$=Vt,xt.copy(E.viewport),wt.copy(E.scissor),kt=E.scissorTest}else xt.copy(Tt).multiplyScalar(ct).round(),wt.copy(It).multiplyScalar(ct).round(),kt=Xt;if(tt!==0&&($=N),_t.bindFramebuffer(O.FRAMEBUFFER,$)&&_t.drawBuffers(E,$),_t.viewport(xt),_t.scissor(wt),_t.setScissorTest(kt),Q){let Et=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,tt)}else if(bt){let Et=B;for(let Ct=0;Ct<E.textures.length;Ct++){let Vt=Ht.get(E.textures[Ct]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,tt,Et)}}else if(E!==null&&tt!==0){let Et=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,tt)}j=-1};function Jh(E){let B=Ht.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=ye.textureFormatReadable(E.format),B.__typeReadable=ye.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,tt,$,Q,bt,Lt,Et=0){if(!(E&&E.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);try{let Jt=E.textures[Et],ae=Jt.format,Ft=Jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let se=Jh(Jt);if(se.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&tt>=0&&tt<=E.height-Q&&O.readPixels(B,tt,$,Q,dt.convert(ae),dt.convert(Ft),bt)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,B,tt,$,Q,bt,Lt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(B>=0&&B<=E.width-$&&tt>=0&&tt<=E.height-Q){let Vt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let Jt=E.textures[Et],ae=Jt.format,Ft=Jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let se=Jh(Jt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(B,tt,$,Q,dt.convert(ae),dt.convert(Ft),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Vt);let Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sd(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Le),O.deleteSync(Ee),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,tt=0){let $=Math.pow(2,-tt),Q=Math.floor(E.image.width*$),bt=Math.floor(E.image.height*$),Lt=B!==null?B.x:0,Et=B!==null?B.y:0;Zt.setTexture2D(E,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,tt,0,0,Lt,Et,Q,bt),_t.unbindTexture()},this.copyTextureToTexture=function(E,B,tt=null,$=null,Q=0,bt=0){let Lt,Et,Ct,Vt,Jt,ae,Ft,se,Le,Ee=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(tt!==null)Lt=tt.max.x-tt.min.x,Et=tt.max.y-tt.min.y,Ct=tt.isBox3?tt.max.z-tt.min.z:1,Vt=tt.min.x,Jt=tt.min.y,ae=tt.isBox3?tt.min.z:0;else{let ue=Math.pow(2,-Q);Lt=Math.floor(E.width*ue),Et=Math.floor(E.height*ue),E.isDataArrayTexture?Ct=Ee.depth:E.isData3DTexture?Ct=Math.floor(Ee.depth*ue):Ct=1,Vt=0,Jt=0,ae=0}$!==null?(Ft=$.x,se=$.y,Le=$.z):(Ft=0,se=0,Le=0);let be=dt.convert(B.format),je=dt.convert(B.type),Dt;B.isData3DTexture?(Zt.setTexture3D(B,0),Dt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Zt.setTexture2DArray(B,0),Dt=O.TEXTURE_2D_ARRAY):(Zt.setTexture2D(B,0),Dt=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let an=_t.getParameter(O.UNPACK_ROW_LENGTH),pe=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Gi=_t.getParameter(O.UNPACK_SKIP_PIXELS),tn=_t.getParameter(O.UNPACK_SKIP_ROWS),_o=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Vt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ae);let gi=E.isDataArrayTexture||E.isData3DTexture,Vi=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let ue=Ht.get(E),Xe=Ht.get(B),In=Ht.get(ue.__renderTarget),Re=Ht.get(Xe.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,In.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let He=0;He<Ct;He++)gi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,Q,ae+He),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(B).__webglTexture,bt,Le+He)),O.blitFramebuffer(Vt,Jt,Vt+Lt,Jt+Et,Ft,se,Ft+Lt,se+Et,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Ht.has(E)){let ue=Ht.get(E),Xe=Ht.get(B);_t.bindFramebuffer(O.READ_FRAMEBUFFER,G),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,J);for(let In=0;In<Ct;In++)gi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,Q,ae+In):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,Q),Vi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,Le+In):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,bt),Q!==0?O.blitFramebuffer(Vt,Jt,Vt+Lt,Jt+Et,Ft,se,Ft+Lt,se+Et,O.COLOR_BUFFER_BIT,O.NEAREST):Vi?O.copyTexSubImage3D(Dt,bt,Ft,se,Le+In,Vt,Jt,Lt,Et):O.copyTexSubImage2D(Dt,bt,Ft,se,Vt,Jt,Lt,Et);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vi?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Dt,bt,Ft,se,Le,Lt,Et,Ct,be,je,Ee.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,bt,Ft,se,Le,Ee.width,Ee.height,Ct,be,Ee.data):O.texSubImage3D(Dt,bt,Ft,se,Le,Lt,Et,Ct,be,je,Ee):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Ft,se,Lt,Et,be,je,Ee.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Ft,se,Ee.width,Ee.height,be,Ee.data):O.texSubImage2D(O.TEXTURE_2D,bt,Ft,se,Lt,Et,be,je,Ee);_t.pixelStorei(O.UNPACK_ROW_LENGTH,an),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Gi),_t.pixelStorei(O.UNPACK_SKIP_ROWS,tn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,_o),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),_t.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){nt=0,Y=0,st=null,_t.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}});function fi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,m=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let p=0;p<m.count;++p)h.push(m.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ff(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let m=[];for(let _=0;_<o[u].length;++_)m.push(o[u][_][d]);let p=ff(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function ff(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?rn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,m=u.count;d<m;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+h,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var g_,O1,pf=Wi(()=>{ui();g_=new Float64Array(1),O1=new Int32Array(g_.buffer)});function js(i,t,e,n=""){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,we),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <fog_vertex>",`#include <fog_vertex>
{ vec4 w=vec4(transformed,1.); 
#ifdef USE_INSTANCING
 w=instanceMatrix*w;
#endif
 vW=(modelMatrix*w).xyz; }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT,uPow,uCourt; ${pi} ${n}`).replace("#include <color_fragment>",`#include <color_fragment>
`+t.color).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.normal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.emi||""))},i.customProgramCacheKey=()=>e,i}function gh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=new zn(n);s.colorSpace=ze,s.wrapS=Mi,s.anisotropy=8;let r=n.getContext("2d");return e&&e(r,i,t),s.needsUpdate=!0,{c:n,x:r,t:s}}function wl(i,t){return new me({uniforms:{map:{value:i},...we,uG:{value:t.gain},uN:{value:new gt(...t.px)},uS:{value:t.scroll||0},uRep:{value:t.rep||1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv; uniform sampler2D map; uniform float uT,uG,uS,uRep,uPow; uniform vec2 uN; void main(){ vec2 u=vec2(vUv.x*uRep+uS*uT,vUv.y); vec2 g=u*uN; vec2 c=(floor(g)+.5)/uN; vec2 fw=fwidth(g); float k=smoothstep(.7,.25,max(fw.x,fw.y)); vec3 a=texture2D(map,u).rgb; vec3 b=texture2D(map,c).rgb; vec2 q=fract(g)-.5; float d=smoothstep(.46,.30,length(q))*1.75; vec3 col=mix(a,b*d,k)*uG*uPow; gl_FragColor=vec4(col+.004,1.); }".replace("*uPow;",t.solo?";":"*uPow;")})}function so(i,t,e,n){let s=[[i*2-2*e,0],[Math.PI/2*e,1],[t*2-2*e,0],[Math.PI/2*e,1],[i*2-2*e,0],[Math.PI/2*e,1],[t*2-2*e,0],[Math.PI/2*e,1]],r=s.reduce((l,c)=>l+c[0],0),o=[],a=[[i-e,t-e],[i-e,-t+e],[-i+e,-t+e],[-i+e,t-e]];for(let l=0;l<n;l++){let c=l/n*r,u=0;for(;c>s[u][0];)c-=s[u][0],u++;let h,d,m=u>>1;if(u&1){let p=[Math.PI/2,0,-Math.PI/2,-Math.PI][m],_=p-c/e;h=[a[m][0]+Math.cos(_)*e,a[m][1]+Math.sin(_)*e],d=[Math.cos(_),Math.sin(_)]}else m==0?(h=[-i+e+c,t],d=[0,1]):m==1?(h=[i,t-e-c],d=[1,0]):m==2?(h=[i-e-c,-t],d=[0,-1]):(h=[-i,-t+e+c],d=[-1,0]);o.push({x:h[0],z:h[1],nx:d[0],nz:d[1],s:l/n*r})}return o.L=r,o}function cs(i,t=160,e){let n=[],s=[],r=[],o=i.length,a=i.map(([c])=>so(12+c,17+c,7+c,t));for(let c=0;c<=t;c++)for(let u=0;u<o;u++){let h=a[u][c%t];n.push(h.x,i[u][1],h.z),s.push(c/t,u/(o-1))}for(let c=0;c<t;c++)for(let u=0;u<o-1;u++){let h=c*o+u,d=h+o;r.push(h,h+1,d,h+1,d+1,d)}let l=new ve;return l.setAttribute("position",new Me(n,3)),l.setAttribute("uv",new Me(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function mf(i,t,e){let n={root:new ke,inside:new ke,outside:new ke,court:new ke};i.add(n.root),n.root.add(n.inside,n.outside),n.inside.add(n.court);let s=js(new Fe({color:870325,roughness:.93,envMapIntensity:.35}),{color:`{ vec2 p=vW.xz; vec3 blue=mix(vec3(.010,.085,.36),vec3(.020,.13,.47),fbm(p*1.3)); float fib=vn(vec2(p.x*420.,p.y*90.))*.5+vn(vec2(p.x*110.,p.y*460.))*.5; float fk=smoothstep(.02,.002,fwidth(p.x)); blue*=mix(1.,.62+.76*fib,fk);
      float sand=smoothstep(.52,.80,fbm(p*vec2(.8,.6)+3.)*.75+.42*vn(p*38.)); blue=mix(blue,vec3(.42,.38,.30),sand*.13);
      vec2 aa=fwidth(p)*.8+.0008; float l=0.; float az=abs(p.y);
      l=max(l,(1.-smoothstep(.025-aa.y,.025+aa.y,abs(az-6.95)))*step(abs(p.x),5.)); l=max(l,(1.-smoothstep(.025-aa.x,.025+aa.x,abs(p.x)))*step(az,7.15));
      l*=.90+.10*vn(p*70.); diffuseColor.rgb=mix(blue,vec3(.80,.83,.86),l); }`,normal:"{ float fk=smoothstep(.012,.0015,fwidth(vW.x)); vec2 n=vec2(vn(vW.xz*vec2(380.,120.)),vn(vW.xz*vec2(120.,380.)+9.))-.5; normal=normalize(normal+(viewMatrix*vec4(n.x,0.,n.y,0.)).xyz*.55*fk); }"},"floor"),r=new Nt(new De(10,20),s);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r.position.y=.002,n.court.add(r);let o=js(new Fe({color:724242,roughness:.38,metalness:0,envMapIntensity:1.1}),{color:"diffuseColor.rgb*=.8+.5*fbm(vW.xz*.7);",rough:"roughnessFactor=mix(.22,.5,fbm(vW.xz*1.7));"},"apron"),a=new Nt(new De(60,80),o);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,a.position.y=-.004,n.inside.add(a);let l=new Fe({color:1119e3,roughness:.34,metalness:.85,envMapIntensity:1.2}),c=[],u=(L,P,X,W,V,k)=>{let it=new Ye(L,P,X);it.translate(W,V,k),c.push(it)},h=5.03,d=10.03;for(let L of[-1,1]){for(let P=0;P<=5;P++)u(.06,4,.08,-5+P*2,2,L*(d+.05));u(10.1,.06,.08,0,4,L*(d+.05)),u(10.1,.05,.06,0,3,L*(d+.05))}for(let L of[-1,1]){for(let P=0;P<=10;P++){let X=-10+P*2;if(P==5)continue;let W=P<2||P>8?4:3;u(.08,W,.06,L*(h+.05),W/2,X)}for(let P of[-1,1])u(.08,.05,7,L*(h+.05),3,P*4.6),u(.08,.06,2.05,L*(h+.05),4,P*9),u(.08,.05,2.05,L*(h+.05),3,P*9),u(.08,3,.08,L*(h+.05),1.5,P*1),u(.07,.07,9,L*(h+.05),.035,P*5.5)}u(10.1,.07,.07,0,.035,d+.05),u(10.1,.07,.07,0,.035,-d-.05);let m=new Nt(fi(c),l);m.castShadow=m.receiveShadow=!0,n.court.add(m);let p=new ln({color:11130336,transparent:!0,opacity:.075,roughness:.03,metalness:0,envMapIntensity:1.7,specularIntensity:1,side:Ne,depthWrite:!1});n.glass=p;let _=[],x=(L,P,X,W,V,k)=>{let it=new De(L-.03,P-.04);it.rotateY(k),it.translate(X,W,V),_.push(it)};for(let L of[-1,1]){for(let P=0;P<5;P++)x(2,3,-4+P*2,1.5,L*d,0);for(let P of[-1,1])for(let X=0;X<2;X++)x(2,3,L*h,1.5,P*(9-X*2),Math.PI/2)}let f=new Nt(fi(_),p);f.renderOrder=5,n.court.add(f);let v=(L,P,X)=>new me({transparent:!0,depthWrite:!1,side:Ne,uniforms:{...we,c:{value:new Ut(X)}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv; uniform vec3 c; uniform float uCourt; void main(){ vec2 g=vUv/${L.toFixed(4)}; vec2 w=fwidth(g)+1e-4; float t=${(P/L).toFixed(4)}; vec2 d=abs(fract(g-.5)-.5); vec2 l=clamp((t*.5+w*.5-d)/w,0.,1.); vec2 av=vec2(t); l=mix(l,av,smoothstep(.35,.9,w)); float a=1.-(1.-l.x)*(1.-l.y); gl_FragColor=vec4(c*uCourt,a); }`}),w=v(.05,.004,3752269),y=[],T=(L,P,X,W,V,k)=>{let it=new De(L,P),ut=it.attributes.uv;for(let C=0;C<ut.count;C++)ut.setXY(C,ut.getX(C)*L,ut.getY(C)*P);it.rotateY(k),it.translate(X,W,V),y.push(it)};for(let L of[-1,1]){T(10,1,0,3.5,L*d,0);for(let P of[-1,1])T(5,3,L*h,1.5,P*3.5,Math.PI/2),T(2,1,L*h,3.5,P*9,Math.PI/2)}let M=new Nt(fi(y),w);M.renderOrder=6,n.court.add(M);let g=new De(10,.86,60,1),b=g.attributes.position,I=g.attributes.uv;for(let L=0;L<b.count;L++){let P=b.getX(L),X=.88+.04*(P/5)**2,W=I.getY(L);b.setY(L,.02+(X-.05)*W),b.setZ(L,Math.sin(P*1.7)*.012*(1-W)),I.setXY(L,P,W*X)}let A=new Nt(g,v(.04,.0035,2106411));A.renderOrder=4,n.court.add(A);let D=new Ye(10,.055,.014,60,1,1),F=D.attributes.position;for(let L=0;L<F.count;L++)F.setY(L,F.getY(L)+.855+.04*(F.getX(L)/5)**2);let N=new Nt(D,new Fe({color:15790836,roughness:.8}));N.castShadow=N.receiveShadow=!0,n.court.add(N);for(let L of[-1,1]){let P=new Nt(new kn(.035,.035,.96,16),l);P.position.set(L*5,.48,0),P.castShadow=!0,n.court.add(P)}{let L=[],P=(C,Z,ot,dt,yt,Mt)=>{let Ot=new Ye(C,Z,ot);Ot.translate(dt,yt,Mt),L.push(Ot)};for(let C of[-1,1])for(let Z of[-1,1])P(.022,.9,.022,C*.22,.45,Z*.22);for(let C of[.62,.92])P(.46,.02,.02,0,C,.22),P(.46,.02,.02,0,C,-.22),P(.02,.02,.46,.22,C,0),P(.02,.02,.46,-.22,C,0);P(.46,.015,.46,0,.62,0);let X=new Nt(fi(L),l);X.castShadow=!0;let W=new ke;W.add(X);let V=new Fe({color:12178478,roughness:.9,emissive:3358720}),k=130,it=new wi(new Qn(.0335,14,10),V,k),ut=new qt;for(let C=0;C<k;C++){let Z=C/k;ut.setPosition((ge()-.5)*.38,.665+Z*.24+ge()*.03,(ge()-.5)*.38),it.setMatrixAt(C,ut)}it.castShadow=!0,W.add(it),W.position.set(1.05,0,-5.6),n.cart=W,n.court.add(W)}let G=13,J=15,nt=js(new Fe({color:1711397,roughness:.9,envMapIntensity:.25}),{color:"diffuseColor.rgb*=.75+.5*fbm(vW.xz*.9+vW.y);"},"conc"),Y=[[0,0],[0,1.15]],st=.5,j=1.15;Y.push([st,j]);let rt=[];for(let L=0;L<G;L++)rt.push([st+.42,j]),Y.push([st+.85,j]),st+=.85,j+=.42,Y.push([st,j]);let xt=st,wt=j,kt=[[xt+.2,wt-.2],[xt+.2,wt+2.6]];st=xt+.7,j=wt+2.6,kt.push([st,j]);for(let L=0;L<J;L++)rt.push([st+.4,j]),kt.push([st+.8,j]),st+=.8,j+=.56,kt.push([st,j]);let et=st,U=j;kt.push([et,U+3]),n.oE=et,n.yE=U;let at=cs(Y,200),mt=cs(kt,200),ct=(L,P)=>{let X=L.attributes.position,W=L.index.array,V=[];for(let k=0;k<W.length;k+=3){let it=!1;for(let ut=0;ut<3;ut++){let C=W[k+ut];P(X.getX(C),X.getY(C),X.getZ(C))&&(it=!0)}it||V.push(W[k],W[k+1],W[k+2])}return L.setIndex(V),L},St=(L,P,X)=>Math.abs(L)<3.3&&X>10;ct(at,St),nt.side=Ne;let zt=new Nt(fi([at,mt]),nt);zt.receiveShadow=!1,n.inside.add(zt);let Tt=L=>gh(4096,128,(P,X,W)=>{P.fillStyle="#04070f",P.fillRect(0,0,X,W);let V=0,k=20;for(P.textBaseline="middle";k<X-200;){let[it,ut,C]=L[V++%L.length];P.font='900 104px "SofiaXC"';let Z=P.measureText(it).width+90;if(k+Z>X)break;P.fillStyle=C,P.fillRect(k,0,Z,W),P.fillStyle=ut,P.fillText(it,k+45,W/2+6),k+=Z+24}}),It=Tt([["ARNE & JAKOB","#f4f7ff","#0b2a7a"],["VAMOS","#0a0f05","#cfe83a"],["FROHE WEIHNACHTEN","#ffffff","#a3151c"],["PADEL","#cfe83a","#071430"]]),Xt=Tt([["FROHE WEIHNACHTEN ARNE","#fff3d8","#5c0d12"],["PLATZ 10.534 WAR GESTERN","#cfe83a","#050b1c"],["TRAINING L\xC4UFT","#eaf1ff","#0b2a7a"]]);n.led=[wl(It.t,{gain:1.5,px:[1024,32],scroll:.012,rep:2}),wl(Xt.t,{gain:1.7,px:[1024,32],scroll:-.008,rep:2})];let H=ct(cs([[-.03,.12],[-.03,1.08]],200),St),ht=new Nt(H,n.led[0]);n.led[0].side=2,n.led[1].side=2,n.inside.add(ht);let lt=new Nt(cs([[xt+.15,wt+.9],[xt+.15,wt+2.3]],200),n.led[1]);n.inside.add(lt);{let L=[],P=(ut,C,Z,ot,dt,yt)=>{let Mt=new Ye(ut,C,Z);Mt.translate(ot,dt,yt),L.push(Mt)};P(1,9.2,10,-3.55,4.6,23.2),P(1,9.2,10,3.55,4.6,23.2),P(8.1,4.5,10,0,6.95,23.2);let X=new Nt(fi(L),nt);n.inside.add(X);let W=gh(1024,512,(ut,C,Z)=>{let ot=ut.createLinearGradient(0,0,0,Z);ot.addColorStop(0,"#0a1a4c"),ot.addColorStop(1,"#03071a"),ut.fillStyle=ot,ut.fillRect(0,0,C,Z),ut.textAlign="center";let dt=ut.createLinearGradient(0,60,0,470);dt.addColorStop(0,"#ffe08a"),dt.addColorStop(.5,"#ffb52e"),dt.addColorStop(1,"#e08a10"),ut.fillStyle=dt,ut.font="900 285px SofiaXC",ut.fillText("7. JANUAR",C/2,270),ut.font="850 128px SofiaXC",ut.fillText("oder wann immer du kannst",C/2,432,C-40)}),V=wl(W.t,{gain:1.25,px:[224,112]}),k=new Nt(new De(7.4,3.7),V);k.rotation.y=Math.PI,k.position.set(0,7,18.14),n.inside.add(k),n.screen=k;let it=new An({color:new Ut(1.6,2.6,5)});for(let[ut,C,Z,ot]of[[.06,4.6,-3.02,2.3],[.06,4.6,3.02,2.3],[6.1,.06,0,4.63]]){let dt=new Nt(new Ye(ut,C,.06),it);dt.position.set(Z,ot,18.16),n.inside.add(dt)}}for(let L of[H,lt.geometry]){let P=L.attributes.uv;for(let X=0;X<P.count;X++)P.setX(X,1-P.getX(X))}let vt=[];rt.forEach(([L,P],X)=>{let W=Math.floor(2*(58+4*L)*.82/.56),V=so(12+L,17+L,7+L,W);V.forEach((k,it)=>{X<G&&Math.abs(k.x)<3.7&&k.z>0||Math.abs((k.s+L*0)/V.L*16%1-.5)<.018||ge()<.035||vt.push([k,P,X])})});let pt=e.crowd,Gt=vt.filter(()=>ge()<pt),Pt={...we},Qt=new me({uniforms:Pt,vertexShader:`attribute vec4 iA; attribute float part; varying vec3 vN,vP; varying vec3 vC; varying float vS; uniform float uT,uEx;
    vec3 hsv(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
    void main(){ float r=iA.x, r2=fract(r*17.31), r3=fract(r*91.7), r4=fract(r*41.3); vec3 p=position; float bob=max(0.,sin(uT*(5.5+r2*2.)+r*6.283)); float amp=(.015+.16*uEx)*(.4+r3); p.y+=bob*amp*step(.5,iA.y); p.x+=sin(uT*(1.3+r2)+r*20.)*.03*p.y; p.z+=sin(uT*(.9+r3)+r*9.)*.02*p.y;
      vec3 sk=mix(vec3(.62,.40,.29),vec3(.24,.13,.08),r4*r4); vec3 sh=r2<.30?hsv(vec3(.60+r3*.05,.75,.10+.35*r4)):r2<.45?hsv(vec3(.0+r3*.03,.8,.25+.3*r4)):r2<.62?vec3(.55+.25*r4):hsv(vec3(r3,.45,.05+.25*r4)); vec3 ha=mix(vec3(.02,.015,.012),vec3(.30,.20,.10),r3*r3);
      if(r3>.86) ha=vec3(.42,.03,.03); vC=part<.5?sk:part<1.5?sh:part<2.5?vec3(.03,.035,.05)*(1.+r3):ha; vS=r;
      vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix*instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vN,vP,vC; varying float vS; uniform float uT,uCourt,uPow,uFlash; uniform vec3 uFlashP; void main(){ vec3 n=normalize(vN); vec3 c=vec3(0.,1.5,0.); vec3 l=c-vP; float d=length(l); l/=d; float k=max(dot(n,l)*.7+.3,0.)*66./(d*d+60.);
      vec3 col=vC*(vec3(.75,.86,1.)*k*uCourt + vec3(.045,.065,.13)*(1.+n.y)*(.35+uPow*.65)); // bounce from the lit court
      float sw=pow(max(0.,sin(atan(vP.z,vP.x)*3.+uT*.55)),14.); col+=vC*vec3(.35,.55,1.)*sw*1.0*uPow*max(n.y*.6+.5,0.); // travelling show light
      vec3 v=normalize(cameraPosition-vP); float rim=pow(1.-max(dot(n,v),0.),3.); col+=vec3(.25,.40,.75)*rim*.10*(.3+.7*uPow)*max(0.,n.y+.4);
      vec3 fl=uFlashP-vP; col+=vC*uFlash*30./(dot(fl,fl)+30.); gl_FragColor=vec4(col,1.); }`}),$t=[[],[],[]];Gt.forEach(L=>{let P=ge();$t[P<.5?0:P<.84?1:2].push(L)}),n.crowd=[];let he=L=>{let P=L.length/7,X=new Float32Array(P*3),W=new Float32Array(P*3),V=new Float32Array(P);for(let it=0;it<P;it++)X.set(L.slice(it*7,it*7+3),it*3),W.set(L.slice(it*7+3,it*7+6),it*3),V[it]=L[it*7+6];let k=new ve;return k.setAttribute("position",new oe(X,3)),k.setAttribute("normal",new oe(W,3)),k.setAttribute("part",new oe(V,1)),k};$t.forEach((L,P)=>{for(let X of["hi","lo"]){let W=L.filter(ot=>ot[2]<e.hiRows==(X=="hi"));if(!W.length)continue;let V=he(t[P][X]),k=new wi(V,Qt,W.length),it=new Float32Array(W.length*4),ut=new qt,C=new qe,Z=new z(0,1,0);W.forEach(([ot,dt,yt],Mt)=>{C.setFromAxisAngle(Z,Math.atan2(-ot.x*.6-ot.nx*8,-ot.z*.6-ot.nz*8)+(ge()-.5)*.3);let Ot=.92+ge()*.14;ut.compose(new z(ot.x+(ge()-.5)*.08,dt+(P==0?.06-.1:0)+0,ot.z+(ge()-.5)*.08),C,new z(Ot,Ot,Ot)),k.setMatrixAt(Mt,ut),it.set([ge(),P,0,0],Mt*4)}),V.setAttribute("iA",new Ei(it,4)),k.frustumCulled=!1,n.inside.add(k),n.crowd.push(k)}});{let L=e.phones,P=new Float32Array(L*3),X=new Float32Array(L*2);for(let V=0;V<L;V++){let k=vt[Math.floor(ge()*vt.length)];P.set([k[0].x-k[0].nx*.25,k[1]+1.3+ge()*.5,k[0].z-k[0].nz*.25],V*3),X.set([ge(),ge()],V*2)}let W=new ve;W.setAttribute("position",new oe(P,3)),W.setAttribute("s",new oe(X,2)),n.phones=new Kn(W,new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:{...we,uPx:{value:900}},vertexShader:"attribute vec2 s; varying float vA; varying float vF; uniform float uT,uPx,uPow,uEx; void main(){ vec3 p=position; p.x+=sin(uT*1.1+s.x*40.)*.08; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float fl=step(.55,s.y); float t=uT*(.55+s.x*.8+uEx*.9)+s.x*77.; float f=pow(max(0.,1.-fract(t)*14.),2.)*step(.62,fract(sin(floor(t)*12.9+s.x*78.)*437.)); vA=(fl>.5?f*3.6*uPow:(.9+.3*sin(uT*2.+s.x*50.))*mix(1.5,.75,uPow)); vF=fl; gl_PointSize=clamp((fl>.5?.55:.16)*uPx/-m.z,1.2,60.); }",fragmentShader:"varying float vA,vF; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*(vF>.5?9.:5.))*smoothstep(1.,.7,d); gl_FragColor=vec4(vec3(.85,.93,1.)*a*vA*2.2,1.); }"})),n.phones.frustumCulled=!1,n.inside.add(n.phones)}let O=new Fe({color:461069,roughness:.7,metalness:.3,side:Ne,envMapIntensity:.3}),re=U+3;n.yR=re,n.inside.add(new Nt(cs([[et,re],[et*.55,re+2.4],[3.2,re+1.6],[3.2,re+2.2],[et*.55,re+3.2],[et+1,re+.6]],160),O));{let L=[],P=so(14.4,19.4,9.4,72);for(let X=0;X<72;X++){let W=P[X],V=P[(X+1)%72],k=(ut,C,Z,ot,dt,yt,Mt)=>{let Ot=new z(ot-ut,dt-C,yt-Z),ft=new kn(Mt,Mt,Ot.length(),6);ft.applyQuaternion(new qe().setFromUnitVectors(new z(0,1,0),Ot.clone().normalize())),ft.translate((ut+ot)/2,(C+dt)/2,(Z+yt)/2),L.push(ft)},it=re-.6;k(W.x,it,W.z,V.x,it,V.z,.07),k(W.x,it+1.2,W.z,V.x,it+1.2,V.z,.07),k(W.x,it+(X&1)*1.2,W.z,V.x,it+(1-(X&1))*1.2,V.z,.045),k(W.x,it,W.z,W.x,it+1.2,W.z,.04)}n.inside.add(new Nt(fi(L),l))}let jt=re-1.4;n.spots=[];let ye=[],_t=[[-13,13],[13,13],[-13,-13],[13,-13]];_t.forEach(([L,P],X)=>{let W=new Xs(X&1?15134719:16774114,X<2?760:1e3,0,.5,.55,1.65);W.position.set(L,jt,P),W.target.position.set(-L*.06,0,-P*.05+(P>0?1.5:-1.5)),X<e.shadows&&(W.castShadow=!0,W.shadow.mapSize.set(e.sm,e.sm),W.shadow.camera.near=12,W.shadow.camera.far=48,W.shadow.bias=-6e-4,W.shadow.normalBias=.02,W.shadow.radius=2.5),W.userData.i0=W.intensity,n.inside.add(W,W.target),n.spots.push(W)});{let L=new Ye(1.5,.42,.3),P=new wi(L,new An({color:16777215}),24),X=new Ge,W=0,V=so(13.9,18.9,8.9,24);for(let k of V)X.position.set(k.x,jt+.25,k.z),X.lookAt(0,0,k.z*.3),P.setMatrixAt(W++,X.matrix.copy((X.updateMatrix(),X.matrix)));P.material.color.setRGB(9,9.6,10.5),n.lamps=P,n.inside.add(P)}n.beams=[];let Ae=(L,P,X,W,V,k)=>{let it=P.clone().sub(L),ut=it.length(),C=new kn(X,W,ut,40,1,!0);C.translate(0,-ut/2,0);let Z=new Nt(C,new me({transparent:!0,depthWrite:!1,side:Ne,blending:hn,uniforms:{...we,c:{value:new Ut(V)},a:{value:k},L:{value:ut}},vertexShader:"varying vec3 vN,vP; varying float vY; uniform float L; void main(){ vY=-position.y/L; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vP; varying float vY; uniform vec3 c; uniform float a,uT,uPow; ${pi} void main(){ vec3 v=normalize(cameraPosition-vP); float f=pow(abs(dot(normalize(vN),v)),2.6); float n=.45+.9*fbm(vP.xz*.22+vec2(uT*.10,vP.y*.25-uT*.05)); float k=f*n*a*exp(-vY*1.7)*smoothstep(1.,.75,vY)*smoothstep(1.5,6.,distance(cameraPosition,vP)); gl_FragColor=vec4(c*k*uPow,1.); }`}));return Z.position.copy(L),Z.quaternion.setFromUnitVectors(new z(0,-1,0),it.normalize()),Z.renderOrder=8,Z.frustumCulled=!1,n.inside.add(Z),n.beams.push(Z),Z},Ht=(L,P,X)=>new z(L,P,X);_t.forEach(([L,P],X)=>{Ae(Ht(L,jt,P),Ht(-L*.06,0,-P*.05),.5,8.2,X&1?12374783:16771532,.17)}),n.movers=[];for(let L=0;L<10;L++){let P=so(14,19,9,10)[L],X=Ae(Ht(P.x,jt,P.z),Ht(P.x,jt-34,P.z),.12,1.5,L%2?4160767:10146047,.2);X.userData={i:L,r:P},n.movers.push(X)}{let L=e.dust,P=new Float32Array(L*3);for(let W=0;W<L;W++)P.set([(ge()-.5)*22,ge()*14,(ge()-.5)*28],W*3);let X=new ve;X.setAttribute("position",new oe(P,3)),n.dust=new Kn(X,new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:{...we,uPx:{value:900}},vertexShader:"uniform float uT,uPx; varying float a; void main(){ vec3 p=position; p.x+=sin(uT*.13+p.y*3.)*.8; p.z+=cos(uT*.11+p.x)*.8; p.y=mod(p.y-uT*.07,14.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; a=smoothstep(.3,1.2,-m.z)*smoothstep(16.,3.,-m.z)*(.4+.6*fract(p.x*7.)); gl_PointSize=clamp(.012*uPx/-m.z,1.,9.); }",fragmentShader:"varying float a; uniform float uPow; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.8,.9,1.)*exp(-d*d*4.)*a*.35*uPow,1.); }"})),n.dust.frustumCulled=!1,n.inside.add(n.dust)}n.hemi=new Gr(6258616,662076,.35),n.inside.add(n.hemi),n.flash=new Li(16773824,0,30,1.6),n.inside.add(n.flash);let Zt=new me({side:Ne,uniforms:{...we},vertexShader:"varying vec2 vUv; varying vec3 vP,vN; void main(){vUv=uv;vP=(modelMatrix*vec4(position,1.)).xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`varying vec2 vUv; varying vec3 vP,vN; uniform float uT,uPow; ${pi} void main(){ float n=88.; float x=vUv.x*n; float id=floor(x+vUv.y*7.); float f=abs(fract(x+vUv.y*7.)-.5); float w=fwidth(x+vUv.y*7.); float ln=1.-smoothstep(.06,.06+w*1.5+.03,f); float h=vP.y/${(re+1).toFixed(2)}; float wave=.45+.55*sin(id*.35-uT*1.6+h*3.); vec3 c=mix(vec3(.05,.22,1.),vec3(.55,.85,1.),wave)*ln*(.35+1.1*wave)*smoothstep(-.02,.15,h); c+=vec3(.010,.014,.024)*(1.+2.*max(0.,vN.y)); float glow=smoothstep(.16,.0,h)*.8; c+=vec3(1.,.62,.28)*glow*step(.35,vn(vec2(x*3.,2.)))*.5; gl_FragColor=vec4(c*uPow,1.); }`});n.outside.add(new Nt(cs([[et+3.5,0],[et+6,5],[et+6.4,11],[et+4.2,re-1],[et+1,re+.8]],180),Zt)),n.outside.add(new Nt(cs([[et+1,re+.8],[et*.55,re+3.3],[3.2,re+2.3]],160),new me({side:2,uniforms:{...we},vertexShader:"varying vec3 vP,vN; varying vec2 vUv; void main(){vUv=uv;vP=(modelMatrix*vec4(position,1.)).xyz;vN=normalize(normal);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`varying vec3 vP,vN; varying vec2 vUv; ${pi} void main(){ float s=.65+.5*fbm(vP.xz*.35); float seam=1.-.5*(1.-smoothstep(.0,.04,abs(fract(vUv.x*44.)-.5)*.5)); float edge=smoothstep(.86,1.,vUv.y); vec3 c=vec3(.045,.060,.095)*s*seam+vec3(.35,.55,.9)*edge*.55+vec3(.03,.06,.16)*smoothstep(.14,0.,vUv.y); gl_FragColor=vec4(c,1.);} `})));let R=new me({uniforms:{...we},vertexShader:"varying vec3 vP,vN,vL; varying float vR,vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vP=w.xyz; vN=normal; vL=position; vR=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71); vec4 m=viewMatrix*w; vD=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec3 vP,vN,vL; varying float vR,vD; uniform float uT; ${pi} void main(){ vec3 c=vec3(.007,.010,.018); if(abs(vN.y)<.5){ vec2 u=vec2(abs(vN.x)>.5?vP.z:vP.x,vP.y); vec2 g=u/vec2(1.9,2.9); vec2 id=floor(g); float on=step(.76,h21(id+floor(vR*99.))); vec2 q=abs(fract(g)-.5); vec2 w=fwidth(g); float win=smoothstep(.32+w.x,.32-w.x,q.x)*smoothstep(.30+w.y,.30-w.y,q.y); win=mix(win,.38,smoothstep(.4,1.2,max(w.x,w.y))); on=mix(on,.24,smoothstep(.6,1.6,max(w.x,w.y))); vec3 lc=mix(vec3(1.,.62,.28),vec3(.75,.88,1.),step(.78,h21(id*1.7+vR))); c+=lc*win*on*(.25+.9*h21(id+3.))*.6; } else { c=vec3(.085,.105,.15)*(.7+.5*vn(vP.xz*.4)); } float fog=1.-exp(-vD*.0021); c=mix(c,vec3(.020,.030,.055),fog); gl_FragColor=vec4(c,1.); }`});{let L=new Ye(1,1,1);L.translate(0,.5,0);let P=e.city,X=new wi(L,R,P),W=new Ge,V=0,k=0;for(;V<P&&k++<6e4;){let it=ge()*6.283,ut=75+Math.pow(ge(),1.25)*620,C=Math.round(Math.cos(it)*ut/26)*26+(ge()-.5)*7,Z=Math.round(Math.sin(it)*ut/26)*26+(ge()-.5)*7;if(Math.hypot(C,Z)<72)continue;let ot=7+ge()*13+(ge()<.1?25+ge()*45:0)*Te(90,300,ut);W.position.set(C,0,Z),W.rotation.y=0,W.scale.set(10+ge()*9,ot,10+ge()*9),W.updateMatrix(),X.setMatrixAt(V++,W.matrix)}X.count=V,X.frustumCulled=!1,n.outside.add(X)}let S=new Nt(new Ir(1400,64),new me({uniforms:{...we},vertexShader:"varying vec3 vP; varying float vD; void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec3 vP; varying float vD; uniform float uT; ${pi} void main(){ vec2 p=vP.xz; vec3 c=vec3(.040,.052,.080)*(.6+.7*fbm(p*.05)); vec2 g=abs(fract(p/26.+.5)-.5)*26.; float rd=min(abs(g.x-13.),abs(g.y-13.)); float far=smoothstep(58.,74.,length(p)); float road=smoothstep(4.2,3.4,rd)*far; c=mix(c,vec3(.016,.017,.022),road); vec2 along=abs(g.x-13.)<abs(g.y-13.)?p.yx:p; float lamp=exp(-pow(abs(fract(along.x/13.)-.5)*13.,2.)*.10)*smoothstep(7.,1.,rd); c+=vec3(1.,.58,.24)*lamp*far*.42; vec2 ca=vec2(along.x/9.+uT*(rd<1.8?.9:.8)*sign(fract(floor(along.y/26.)*.5)-.25),1.); float car=step(.80,h21(vec2(floor(ca.x),floor(along.y/26.))))*smoothstep(.10,.03,abs(fract(ca.x)-.5))*smoothstep(1.2,.6,abs(rd-1.6)); c+=vec3(1.,.9,.75)*car*far*2.2; float r=length(p/vec2(1.,1.12)); c+=vec3(.10,.28,1.)*exp(-pow(max(0.,r-46.)/11.,2.))*.34; float fog=1.-exp(-vD*.0021); c=mix(c,vec3(.020,.030,.055),fog); gl_FragColor=vec4(c,1.); }`}));S.rotation.x=-Math.PI/2,S.position.y=-.05,n.outside.add(S);let q=new Nt(new Qn(1600,48,32),new me({side:$e,depthWrite:!1,uniforms:{...we},vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform float uT; ${pi} void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(vec3(.030,.042,.075),vec3(.004,.007,.018),pow(h,.45)); vec2 u=d.xz/(d.y+.25); float cl=fbm(u*2.2+uT*.004); c=mix(c,vec3(.030,.038,.062),smoothstep(.45,.85,cl)*.7); vec3 g=floor(d*260.); float s=fract(sin(dot(g,vec3(12.98,78.23,37.71)))*43758.5); float st=step(.9975,s)*smoothstep(.05,.3,h)*(1.-smoothstep(.4,.7,cl)); vec3 q=fract(d*260.)-.5; c+=vec3(.8,.9,1.)*st*exp(-dot(q,q)*22.)*(1.1+.7*sin(uT*3.+s*9000.)); gl_FragColor=vec4(c,1.); }`}));q.frustumCulled=!1,n.sky=q,n.root.add(q);{let L=e.snow,P=new Float32Array(L*3),X=new Float32Array(L);for(let V=0;V<L;V++)P.set([ge(),ge(),ge()],V*3),X[V]=ge();let W=new ve;W.setAttribute("position",new oe(P,3)),W.setAttribute("s",new oe(X,1)),n.snow=new Kn(W,new me({transparent:!0,depthWrite:!1,uniforms:{...we,uPx:{value:900},uMin:{value:0},uA:{value:1},uB:{value:60}},vertexShader:`attribute float s; uniform float uT,uPx,uMin,uB; varying float a; void main(){ vec3 B=vec3(uB); vec3 v=vec3(sin(uT*.6+s*40.)*.02,-uT*(1.3+s)/uB,uT*.35/uB); vec3 p=(fract(position+v-cameraPosition/B)-.5)*B+cameraPosition; vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; bool roof=p.y<${(re+2.3).toFixed(1)}; float r=length(max(abs(p.xz)-vec2(9.,14.),0.)); a=smoothstep(.4,2.,-m.z)*smoothstep(uB*.5,uB*.3,-m.z)*(roof? smoothstep(6.,4.,r)*smoothstep(4.,12.,p.y):1.); gl_PointSize=clamp((.028+.03*s)*uPx/-m.z,1.,14.); }`,fragmentShader:"varying float a; uniform float uA; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.62,.70,.85),smoothstep(1.,.2,d)*a*uA*.75); }"})),n.snow.frustumCulled=!1,n.snow.renderOrder=9,n.root.add(n.snow)}return n.tick=L=>{for(let P of n.movers){let{i:X,r:W}=P.userData,V=L*.5+X*1.7,k=Ht(-W.x*.2+Math.sin(V)*9+W.nx*13,3,-W.z*.1+Math.cos(V*.83)*11+W.nz*13).sub(P.position).normalize();P.quaternion.setFromUnitVectors(new z(0,-1,0),k)}},n.power=L=>{we.uPow.value=L,we.uCourt.value=L,n.spots.forEach(P=>P.intensity=P.userData.i0*L),n.lamps.material.color.setRGB(9*L+.02,9.6*L+.02,10.5*L+.02),n.hemi.intensity=.35*(.2+.8*L)},n}function gf(i){let t={root:new ke};i.add(t.root);let e=Vn,n=34,s=3,r=4.6,o=js(new Fe({color:6973540,roughness:.78,side:Ne,envMapIntensity:.2}),{color:"{ vec2 u=abs(normalize(vNormal).y)>.0?vec2(vW.z,vW.y):vW.xz; u=vec2(vW.z,vW.y+vW.x*.9); float n=fbm(u*vec2(.9,1.6)); diffuseColor.rgb*=.55+.7*n; float st=fbm(vec2(vW.z*2.2,vW.y*.25)); diffuseColor.rgb*=mix(1.,.62,smoothstep(.45,.75,st)*smoothstep(4.6,.5,vW.y)); float j=abs(fract(vW.z/2.4)-.5)*2.4; diffuseColor.rgb*=.35+.65*smoothstep(.008,.02,j); vec2 b=vec2(abs(fract(vW.z/2.4)-.5)*2.4-.45,abs(abs(vW.y-2.2)-1.1)); diffuseColor.rgb*=.5+.5*smoothstep(.022,.034,length(b)); }",normal:"{ float e=.01; vec2 u=vec2(vW.z,vW.y+vW.x*.9)*3.; float a=fbm(u),b=fbm(u+vec2(e*8.,0.)),c=fbm(u+vec2(0.,e*8.)); normal=normalize(normal+(viewMatrix*vec4(0.,c-a,b-a,0.)).xyz*1.1); }"},"twall"),a=new Ri;a.moveTo(-s,0),a.lineTo(-s,r-.9),a.lineTo(-s+.9,r),a.lineTo(s-.9,r),a.lineTo(s,r-.9),a.lineTo(s,0);let l=a.getPoints(),c=[],u=[],h=2,d=(f,v,w,y)=>{let T=c.length/3;c.push(f.x,f.y,w,v.x,v.y,w,v.x,v.y,y,f.x,f.y,y),u.push(T,T+1,T+2,T,T+2,T+3)};for(let f=0;f<5;f++)d(l[f],l[f+1],e+n,18.5);let m=new ve;m.setAttribute("position",new Me(c,3)),m.setIndex(u),m.computeVertexNormals();let p=new Nt(m,o);p.receiveShadow=!0,t.root.add(p);let _=new Nt(new De(s*2,n+e-18.5),js(new Fe({color:1382171,roughness:.3,envMapIntensity:.7}),{color:"{ float n=fbm(vW.xz*vec2(1.1,.7)); diffuseColor.rgb*=.6+.8*n; float y=1.-smoothstep(.035,.045,abs(abs(vW.x)-2.35)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.42,.05),y*(.35+.65*smoothstep(.35,.6,fbm(vW.xz*4.)))); }",rough:"{ float w=smoothstep(.42,.62,fbm(vW.xz*vec2(.55,.35)+4.)); roughnessFactor=mix(.62,.05,w); }",normal:"{ float w=smoothstep(.42,.62,fbm(vW.xz*vec2(.55,.35)+4.)); vec2 n=(vec2(vn(vW.xz*26.),vn(vW.xz*26.+7.))-.5)*.35*(1.-w)+(vec2(vn(vW.xz*3.+uT*.2),vn(vW.xz*3.+4.-uT*.2))-.5)*.02; normal=normalize(normal+(viewMatrix*vec4(n.x,0.,n.y,0.)).xyz); }",emi:"{ float w=smoothstep(.42,.62,fbm(vW.xz*vec2(.55,.35)+4.)); vec3 I=normalize(vW-cameraPosition); vec3 nn=normalize(vec3((vn(vW.xz*vec2(9.,5.))-.5)*mix(.10,.012,w),1.,(vn(vW.xz*vec2(7.,6.)+3.)-.5)*mix(.10,.012,w))); vec3 R=reflect(I,nn); if(R.z<0.){ float t=(38.25-vW.z)/R.z; vec3 h=vW+R*t; float sx=sign(h.x); float hx=h.x-sx*uOpen*3.05; if(t>0.&&hx*sx>0.){ vec2 u=vec2(hx/5.1+.5,(h.y-1.54)/1.98); float in_=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.); vec3 c=vec3(0.); for(int i=-2;i<3;i++) c+=textureLod(uLed,u+vec2(0.,float(i)*mix(.05,.02,w)),mix(5.,3.2,w)).rgb*.2; float F=.05+.95*pow(1.-max(dot(-I,nn),0.),5.); totalEmissiveRadiance+=c*in_*F*mix(1.6,6.,w); } } }"},"tfloor","uniform sampler2D uLed; uniform float uOpen;"));_.rotation.x=-Math.PI/2,_.position.set(0,.006,(e+n+18.5)/2),_.receiveShadow=!0,t.floor=_,t.root.add(_),t.strips=[],t.lights=[];for(let f=0;f<9;f++){let v=e+2.2+f*3.2;for(let w of[-1,1]){let y=new Nt(new Ye(.05,1.9,.05),new An({color:0}));y.position.set(w*(s-.45),r-.47,v),y.rotation.z=w*Math.PI/4,y.scale.y=.62,y.userData.i=f,t.strips.push(y),t.root.add(y)}}for(let f=0;f<4;f++){let v=new Li(16756838,0,16,1.8);v.position.set(0,r-.7,e+3+f*6.2),v.userData.i=f*2,t.lights.push(v),t.root.add(v)}t.spill=new Xs(14674687,0,60,.55,.8,1.1),t.spill.position.set(0,5.5,e-14),t.spill.target.position.set(0,.3,e+10),t.root.add(t.spill,t.spill.target),t.inner=[];for(let f=0;f<5;f++)for(let v of[-1,1]){let w=new Nt(new Ye(.04,.04,2.6),new An({color:new Ut(1.1,1.8,3.6)}));w.position.set(v*(s-.06),1.05,21+f*3.5),t.root.add(w)}t.il=new Li(8368383,26,26,1.5),t.il.position.set(0,2.6,29),t.root.add(t.il);let x=js(new Fe({color:3948873,roughness:.42,metalness:.9,envMapIntensity:.8}),{color:"{ float n=fbm(vW.xy*vec2(1.5,3.)); float sc=vn(vec2(vW.x*3.,vW.y*170.)); diffuseColor.rgb*=.55+.55*n+.18*sc; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.045,.02),smoothstep(.62,.80,fbm(vW.xy*2.6+5.))*smoothstep(1.6,.0,vW.y)*.8); if(vW.y<.42){ float h=step(.5,fract((vW.x+vW.y)*2.4)); vec3 hz=mix(vec3(.02),vec3(.62,.46,.03),h); diffuseColor.rgb=mix(hz,diffuseColor.rgb,smoothstep(.35,.75,n)*.75);} }",rough:"roughnessFactor=clamp(.28+.45*fbm(vW.xy*3.),.1,1.);"},"door");t.leaf=[],t.led=gh(1536,512),t.led.t.generateMipmaps=!0,t.led.t.minFilter=Gn,we.uLed.value=t.led.t,t.ledM=wl(t.led.t,{gain:1.9,px:[288,96],solo:!0});for(let f of[-1,1]){let v=new ke,w=[],y=(A,D,F,N,G,J)=>{let nt=new Ye(A,D,F);nt.translate(N,G,J),w.push(nt)};y(3,4.6,.22,f*1.5,2.3,0);for(let A of[.5,1.35,3.72,4.4])y(2.96,.12,.1,f*1.5,A,.15);for(let A of[.1,2.9])y(.14,4.5,.12,f*A,2.3,.15);for(let A=1;A<5;A++)y(.07,.72,.07,f*(.1+A*.56),.93,.13);for(let A=0;A<9;A++)for(let D of[.1,2.9]){let F=new kn(.022,.026,.03,8);F.rotateX(Math.PI/2),F.translate(f*D,.3+A*.5,.22),w.push((F.toNonIndexed,F))}let T=new Nt(fi(w),x);T.castShadow=T.receiveShadow=!0,v.add(T);let M=new De(2.55,1.98),g=M.attributes.uv;for(let A=0;A<g.count;A++)g.setX(A,f<0?g.getX(A)*.5:.5+g.getX(A)*.5);let b=new Nt(M,t.ledM);b.position.set(f*1.285,2.53,.245),v.add(b);let I=new Nt(new Ye(2.62,2.05,.05),new Fe({color:329224,roughness:.5}));I.position.set(f*1.31,2.53,.213),v.add(I),v.position.z=e,t.leaf.push(v),t.root.add(v)}t.panelLight=(new Xr,null),t.pl=new Li(13625402,0,12,1.7),t.pl.position.set(0,2.5,e+1.5),t.root.add(t.pl),t.seam=new Nt(new De(.035,4.6),new An({color:16777215})),t.seam.position.set(0,2.3,e-.05),t.root.add(t.seam),t.glow=new Nt(new De(16,10),new me({transparent:!0,depthWrite:!1,depthTest:!1,blending:hn,uniforms:{...we,a:{value:0},o:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv; uniform float a,o,uT; ${pi} void main(){ vec2 p=(vUv-.5)*vec2(16.,10.); float w=o*2.6+.05; float d=max(abs(p.x)-w,0.); float dy=max(abs(p.y)-2.1,0.); float g=exp(-d*(1.4-.9*o))*exp(-dy*1.3); float ang=atan(p.x,p.y+3.5); float ray=.55+.75*fbm(vec2(ang*9.,uT*.25)); g*=ray*smoothstep(8.,5.,abs(p.x))*smoothstep(5.,3.5,abs(p.y)); gl_FragColor=vec4(vec3(.72,.85,1.)*g*a,1.); }`})),t.glow.position.set(0,2.3,e+.6),t.glow.renderOrder=20,t.root.add(t.glow),t.fog=[];for(let f=0;f<7;f++){let v=new Nt(new De(9,2.6),new me({transparent:!0,depthWrite:!1,uniforms:{...we,s:{value:f*3.7},c:{value:new Ut(.1,.085,.075)},a:{value:.5}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv; uniform float uT,s,a; uniform vec3 c; ${pi} void main(){ float n=fbm(vUv*vec2(4.,2.)+vec2(uT*.08+s,s-uT*.03)); float k=smoothstep(.0,.25,vUv.y)*smoothstep(1.,.2,vUv.y)*smoothstep(0.,.2,vUv.x)*smoothstep(1.,.8,vUv.x); gl_FragColor=vec4(c,smoothstep(.35,.85,n)*k*a); }`}));v.position.set(0,.95,e+.8+f*1.9),v.renderOrder=10+(7-f),t.fog.push(v),t.root.add(v)}return t.set=({lamps:f=1,open:v=0,on:w=1,warm:y=1,t:T=0})=>{we.uOpen.value=v;let M=new Ut(1,.58,.26).lerp(new Ut(.75,.87,1),1-y);for(let g of t.strips){let b=Math.max(0,Math.min(1,f-g.userData.i)),I=b<1&&b>0?Math.sin(T*90)>0?1:.2:b;g.material.color.setRGB(M.r*5*I+.012,M.g*5*I+.012,M.b*5*I+.012)}t.lights.forEach(g=>{g.color.copy(M),g.intensity=62*Math.max(0,Math.min(1,f-g.userData.i))}),t.leaf[0].position.x=-v*3.05,t.leaf[1].position.x=v*3.05,t.seam.visible=v<.002,t.seam.material.color.setRGB(2.4*w,3*w,4*w),t.glow.material.uniforms.o.value=v,t.glow.material.uniforms.a.value=(v<.002?.1:.55+1.5*Math.sin(Math.min(1,v*1.6)*Math.PI*.5))*w,t.spill.intensity=v*900*w,t.pl.intensity=w*5*(1-v)},t}var we,ge,pi,Vn,Te,xh=Wi(()=>{ui();pf();we={uT:{value:0},uEx:{value:0},uPow:{value:1},uCourt:{value:1},uFlash:{value:0},uFlashP:{value:new z},uLed:{value:null},uOpen:{value:0}},ge=(i=>()=>(i=i*16807%2147483647)/2147483647)(4711),pi="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}";Vn=38;Te=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}});function Bi(i,t,e=oo()){let n=i.clone().normalize(),s=n.clone().cross(t).normalize(),r=s.clone().cross(n);return e.setFromRotationMatrix(y_.makeBasis(n,r,s))}function w_(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;i[n+1][0]<t;)n++;let[s,r]=i[n],[o,a]=i[n+1],l=n?i[n-1]:i[n],c=n+2<e?i[n+2]:i[n+1],u=o-s,h=(t-s)/u,d={},m=2*h**3-3*h*h+1,p=h**3-2*h*h+h,_=-2*h**3+3*h*h,x=h**3-h*h,f=(y,T,M,g)=>{let b=(T-y)/u,I=n?(T-M)/(o-l[0]):0,A=n+2<e?(g-y)/(c[0]-s):0,D=3*Math.abs(b);return I=Math.max(-D,Math.min(D,I)),A=Math.max(-D,Math.min(D,A)),m*y+p*u*I+_*T+x*u*A},v=[l,i[n],i[n+1],c].map(y=>Bi(_e(...y[1].rd).normalize(),_e(...y[1].rn)).toArray());for(let y of[2,0,3]){let T=y==2||y==0?v[1]:v[2];v[y].reduce((M,g,b)=>M+g*T[b],0)<0&&(v[y]=v[y].map(M=>-M))}let w=new qe(...[0,1,2,3].map(y=>f(v[1][y],v[2][y],v[0][y],v[3][y]))).normalize();for(let y of E_)d[y]=Array.isArray(r[y])?r[y].map((T,M)=>f(T,a[y][M],l[1][y][M],c[1][y][M])):f(r[y],a[y],l[1][y],c[1][y]);return d.rd=_e(1,0,0).applyQuaternion(w).toArray(),d.rn=_e(0,1,0).applyQuaternion(w).toArray(),d}function _h(i,t,e){let n=i.moves,s=n[0][2],r=n[0][3],o=n[0][4],a=.19,l=v=>{let w,y,T,M=0,g=v=="l"?1:-1,b=I=>[I[2]+Math.cos(I[4])*g*(a+.05),I[3]-Math.sin(I[4])*g*(a+.05),I[4]+g*.28];[w,y,T]=b(n[0]);for(let I=1;I<n.length;I++){let A=n[I],D=n[I-1],F=Math.max(1,Math.round(Math.hypot(A[2]-D[2],A[3]-D[3])/.75)),N=(A[1]-A[0])/F;for(let G=0;G<F;G++){let J=Math.sign((A[2]-D[2])*Math.cos(A[4])-(A[3]-D[3])*Math.sin(A[4]))==g,nt=A[0]+N*(G+(J?0:.42)),Y=nt+N*.56,st=(G+1)/F,j=[0,0,D[2]+(A[2]-D[2])*st,D[3]+(A[3]-D[3])*st,D[4]+(A[4]-D[4])*st],rt=b(j);if(t>=Y)[w,y,T]=rt;else if(t>nt){let xt=(t-nt)/(Y-nt),wt=xt*xt*(3-2*xt);return w+=(rt[0]-w)*wt,y+=(rt[1]-y)*wt,T+=(rt[2]-T)*wt,M=Math.sin(xt*Math.PI)*.1,[w,y,T,M]}}}return[w,y,T,M]};for(let v=1;v<n.length;v++){let w=n[v];if(t>w[0]){let y=Math.min(1,(t-w[0])/(w[1]-w[0])),T=y*y*(3-2*y),M=n[v-1];s=M[2]+(w[2]-M[2])*T,r=M[3]+(w[3]-M[3])*T,o=M[4]+(w[4]-M[4])*T}}let c=t*2*Math.PI*1.15+(i.ph||0),u={...S_,...i.ready||{}},h=u,d=0;for(let v of i.hits){let w=b_[v.type],y=w[0][0],T=w[w.length-1][0],M=t-v.t;if(!(M<y||M>T)){if(!v.keys){let g=o,b,I,A;{let F=A_(n,v.t);b=F[0],I=F[1],A=F[2]}let D=v.ball.clone().sub(_e(b,0,I)).applyAxisAngle(_e(0,1,0),-A);v.keys=w.map(([F,N])=>{let G={...u,...N};if(G.g==="C"){let J=_e(...G.rd).normalize();G.g=D.clone().addScaledVector(J,-T_).toArray()}return[F,G]})}h=w_(v.keys,M),d=1-Mn.smoothstep(Math.abs(M),.3,.7);break}}let m=1-d,p=Math.sin(c)*.014*m,_=Math.sin(c*.5+1)*.025*m,x={...h,x:s,z:r,yaw:o,t,px:_,pz:0,hy:h.hy+.012-p,pel:[...h.pel],ch:[...h.ch],g:[...h.g],l:[...h.l]};x.pel[2]+=_*.6,x.ch[1]+=Math.sin(c*.5)*.04*m,x.g[1]-=-p,x.l[1]+=p;let f=(v,w,y,T,M)=>{let g=v-s,b=w-r,I=Math.cos(o),A=Math.sin(o);return[g*I-b*A,T,g*A+b*I,y-o,T*2.2]};for(let v of"lr"){let w=l(v);if(x["f"+v]=f(w[0],w[1],w[2],w[3],v),x.py>.001){let y=x.py;x["f"+v][1]+=y*(v=="r"?1.45:.92),x["f"+v][2]-=y*(v=="r"?1:.05),x["f"+v][4]+=y*(v=="r"?2.6:1.3)}else x["f"+v][4]+=Math.max(0,.1+Math.sin(c+(v=="l"?0:2.2))*.1)*m+d*.12*(v=="r"?1.6:.3)}return x.look=i.look&&i.look(t)||e,x.smile=i.smile??.4,i.rig.apply(x),x}function A_(i,t){let e=i[0][2],n=i[0][3],s=i[0][4];for(let r=1;r<i.length;r++){let o=i[r];if(t>o[0]){let a=Math.min(1,(t-o[0])/(o[1]-o[0])),l=a*a*(3-2*a),c=i[r-1];e=c[2]+(o[2]-c[2])*l,n=c[3]+(o[3]-c[3])*l,s=c[4]+(o[4]-c[4])*l}}return[e,n,s]}var _e,oo,y_,V1,W1,X1,ro,Al,M_,S_,b_,E_,T_,bf=Wi(()=>{ui();_e=(i=0,t=0,e=0)=>new z(i,t,e),oo=()=>new qe,y_=new qt,V1=_e(),W1=_e(),X1=_e();ro=(i,t,e,n="YXZ")=>new qe().setFromEuler(new Tn(i,t,e,n)),Al=class{constructor(t){this.ch=t;let e=this.J={};for(let n of t.j.bones)e[n.name]=_e(...n.head);this.wq={},this.wp={},this.par={},t.j.bones.forEach(n=>{this.par[n.name]=n.parent>=0?t.j.bones[n.parent].name:null}),this.limb={};for(let n of"lr"){this.limb["arm"+n]=this.mk("upperarm_"+n,"lowerarm_"+n,"hand_"+n,_e(0,-.25,-1)),this.limb["leg"+n]=this.mk("thigh_"+n,"calf_"+n,"foot_"+n,_e(0,0,1));let s=e["hand_"+n],r=e["index_01_"+n],o=e["pinky_01_"+n],a=e["middle_01_"+n],l=a.clone().sub(s).normalize(),c=r.clone().sub(s).cross(o.clone().sub(s)).normalize(),u=e["thumb_03_"+n].clone().sub(a);c.dot(u)<0&&c.negate();let h=r.clone().sub(o).normalize();this["palm"+n]=c,this["hdir"+n]=l;let d=h.clone().multiplyScalar(.8).add(l.clone().multiplyScalar(.55)).normalize();this["grip"+n]={q:Bi(d,c).invert(),off:a.clone().sub(s).multiplyScalar(.8).add(c.clone().multiplyScalar(.034))},this["curl"+n]={};for(let m of["index","middle","ring","pinky"]){let p=e[m+"_02_"+n].clone().sub(e[m+"_01_"+n]).normalize();this["curl"+n][m]=p.cross(c).normalize()}this["thax"+n]=e["thumb_03_"+n].clone().sub(e["thumb_01_"+n]).normalize().cross(c.clone().addScaledVector(h,-.6)).normalize()}this.fh=e.foot_l.y,this.hipH=e.thigh_l.y,this.gripW=_e(),this.gripQ=oo()}mk(t,e,n,s){let r=this.J,o=r[e].clone().sub(r[t]),a=r[n].clone().sub(r[e]);return{a:t,b:e,c:n,l1:o.length(),l2:a.length(),r1:Bi(o,s).invert(),r2:Bi(a,s).invert()}}set(t,e){let n=this.par[t],s=this.ch.B[t];return n?(this.wp[t]=this.J[t].clone().sub(this.J[n]).applyQuaternion(this.wq[n]).add(this.wp[n]),s.quaternion.copy(this.wq[n]).invert().multiply(e)):(this.wp[t]=this.J[t].clone(),s.quaternion.copy(e)),this.wq[t]=e.clone(),this.wp[t]}ik(t,e,n){let s=this.wp[t.a]=this.J[t.a].clone().sub(this.J[this.par[t.a]]).applyQuaternion(this.wq[this.par[t.a]]).add(this.wp[this.par[t.a]]),r=e.clone().sub(s),o=r.length(),a=(t.l1+t.l2)*.997;o>a&&(r.multiplyScalar(a/o),o=a),o=Math.max(o,Math.abs(t.l1-t.l2)+.02),r.normalize();let l=n.clone().addScaledVector(r,-n.dot(r)).normalize(),c=Mn.clamp((t.l1*t.l1+o*o-t.l2*t.l2)/(2*t.l1*o),-1,1),u=Math.sqrt(1-c*c),h=s.clone().addScaledVector(r,c*t.l1).addScaledVector(l,u*t.l1),d=s.clone().addScaledVector(r,o);this.set(t.a,Bi(h.clone().sub(s),l).multiply(t.r1)),this.set(t.b,Bi(d.clone().sub(h),l).multiply(t.r2))}curl(t,e,n=e){for(let s in this["curl"+t])for(let r=1;r<4;r++)this.ch.B[`${s}_0${r}_${t}`].quaternion.setFromAxisAngle(this["curl"+t][s],e*[0,.95,1.15,.7][r]);for(let s=1;s<4;s++)this.ch.B[`thumb_0${s}_${t}`].quaternion.setFromAxisAngle(this["thax"+t],n*[0,.15,.45,.5][s])}apply(t){let{ch:e}=this,n=e.H/1.85;e.root.position.set(t.x,0,t.z),e.root.rotation.y=t.yaw;let s=ro(t.pel[0],t.pel[1],t.pel[2]);this.wq.Root=oo(),this.wp.Root=_e(t.px||0,t.py-t.hy*n,t.pz||0),e.B.Root.position.copy(this.wp.Root),e.B.Root.quaternion.identity(),this.set("pelvis",s),this.wp.pelvis=this.J.pelvis.clone().sub(this.J.Root).add(this.wp.Root);let r=t.ch;for(let p=1;p<4;p++){let _=[0,.28,.62,1][p];this.set("spine_0"+p,ro(t.pel[0]+(r[0]-t.pel[0])*_,t.pel[1]+(r[1]-t.pel[1])*_,t.pel[2]+(r[2]-t.pel[2])*_))}let o=this.wq.spine_03;for(let p of"lr"){let _=t["f"+p],x=_e(_[0],_[1]+this.fh,_[2]),f=_[3],v=_[4]||0,w=ro(v,f,0),y=Math.max(0,v);x.y+=Math.sin(y)*.13,x.add(_e(Math.sin(f),0,Math.cos(f)).multiplyScalar(-(1-Math.cos(y))*-.13));let T=_e(Math.sin(f*.8+t.pel[1]*.2)+(p=="l"?.12:-.12),.1,Math.cos(f*.8));this.ik(this.limb["leg"+p],x,T),this.set("foot_"+p,w),e.B["ball_"+p].quaternion.setFromAxisAngle(_e(1,0,0),-y*.9)}let a=oo();{let p=new Tn().setFromQuaternion(o,"YXZ"),_=this.wp.spine_03.clone().add(_e(0,.35,0)),x=t.look.clone().sub(e.root.position).applyAxisAngle(_e(0,1,0),-t.yaw).sub(_),f=Math.atan2(x.x,x.z),v=-Math.atan2(x.y,Math.hypot(x.x,x.z)),w=Mn.clamp(Math.atan2(Math.sin(f-p.y),Math.cos(f-p.y)),-1.25,1.25);f=p.y+w,t.eyePitch=v*.3,v=Mn.clamp(v*.74,-.95,.42);let y=ro(v,f,0);a.copy(o).slerp(y,.45),this.set("neck_01",a),this.set("head",y);let T=Mn.clamp(t.eyeYaw||0,-.3,.3);for(let M of e.eyes)M.rotation.set(Mn.clamp(t.eyePitch||0,-.25,.25),T,0)}let l=_e(...t.g),c=_e(...t.rd).normalize(),u=Bi(c,_e(...t.rn)).multiply(this.gripr.q),h=l.clone().sub(this.gripr.off.clone().applyQuaternion(u));this.arm("r",h,_e(...t.ep),u),this.curl("r",1.22,1.5);let d=_e(...t.l);this.arm("l",d,_e(...t.el),t.lq||null),this.curl("l",t.lc??.45,.35),this.gripW.copy(this.wp.hand_r).add(this.gripr.off.clone().applyQuaternion(u)),this.gripQ.copy(Bi(c,_e(...t.rn)));let m=t.t!==void 0?M_(t.t+e.H*37):0;e.body&&(e.body.morphTargetInfluences[0]=m,e.body.morphTargetInfluences[1]=t.smile??.35)}arm(t,e,n,s){let r=this.J["upperarm_"+t].clone().sub(this.J.spine_03).applyQuaternion(this.wq.spine_03).add(this.wp.spine_03),o=e.clone().sub(r).normalize(),a=Math.max(0,o.y),l=this.wq.spine_03.clone(),c=t=="l"?1:-1,u=o.clone().applyQuaternion(l.clone().invert());if(this.set("clavicle_"+t,l.multiply(ro(0,-c*Mn.clamp(u.z,-.4,1)*.28,c*a*.42,"XYZ"))),this.ik(this.limb["arm"+t],e,n),!s)s=this.wq["lowerarm_"+t].clone();else{let h=this.limb["arm"+t],d=this.wp["lowerarm_"+t].clone().negate().add(e).normalize(),m=s.clone().multiply(this.wq["lowerarm_"+t].clone().invert()),p=d.dot(_e(m.x,m.y,m.z)),_=new qe(d.x*p,d.y*p,d.z*p,m.w).normalize();_.w<0&&_.set(-_.x,-_.y,-_.z,-_.w);let x=oo().slerp(_,.55).multiply(this.wq["lowerarm_"+t]);this.set("lowerarm_"+t,x)}this.set("hand_"+t,s)}},M_=i=>{let t=i%3.7/.16;return t<1?Math.sin(t*Math.PI):0},S_={hy:.11,py:0,pel:[.22,0,0],ch:[.42,-.05,0],g:[-.1,.98,.42],rd:[.55,.62,.35],rn:[.45,0,1],l:[.13,1.13,.47],ep:[-.7,-.6,-.4],el:[.55,-.85,-.35],lc:.7},b_={fore:[[-.75,{}],[-.42,{hy:.13,pel:[.12,-.55,0],ch:[.22,-1.05,0],g:[-.62,1.18,-.22],rd:[-.55,.6,-.55],rn:[-.75,.1,.45],l:[-.02,1.22,.42],ep:[-.5,-.5,-.9],lc:.3}],[-.16,{hy:.15,pel:[.15,-.25,0],ch:[.25,-.6,0],g:[-.62,.88,.02],rd:[-.75,-.1,-.45],rn:[-.35,.15,.95],l:[.28,1.15,.38],ep:[-.4,-.6,-.8],lc:.3}],[0,{hy:.11,pel:[.14,.1,0],ch:[.22,.05,0],g:"C",rd:[-.92,.18,.25],rn:[.08,.12,1],l:[.36,1.12,.22],ep:[-.5,-.8,-.3],lc:.3}],[.16,{hy:.08,pel:[.1,.35,0],ch:[.16,.55,0],g:[.02,1.32,.62],rd:[.1,.75,.55],rn:[.85,.1,.45],l:[.38,1.1,.05],ep:[-.7,-.2,.2],lc:.3}],[.36,{hy:.08,pel:[.1,.4,0],ch:[.16,.8,0],g:[.24,1.48,.22],rd:[.55,.3,-.75],rn:[.75,.2,.55],l:[.34,1.1,.1],ep:[-.4,-.1,.8]}],[.8,{}]],back:[[-.75,{}],[-.42,{hy:.13,pel:[.12,.55,0],ch:[.24,1.05,0],g:[.42,1.2,.08],rd:[.45,.72,-.45],rn:[-.75,0,.55],l:[.55,1.24,-.02],ep:[-.3,-.6,.5],lc:.8}],[-.16,{hy:.15,pel:[.15,.35,0],ch:[.26,.75,0],g:[.34,.98,.26],rd:[.8,.15,.05],rn:[-.2,.15,.95],l:[.45,1.12,.1],ep:[-.4,-.6,.5],lc:.6}],[0,{hy:.11,pel:[.14,.15,0],ch:[.22,.3,0],g:"C",rd:[.9,.22,.22],rn:[-.08,.12,1],l:[.4,1.02,-.02],ep:[-.4,-.7,.4],el:[.35,-.5,-.8],lc:.4}],[.18,{hy:.09,pel:[.12,-.1,0],ch:[.18,-.3,0],g:[-.48,1.3,.5],rd:[-.35,.75,.45],rn:[-.85,.1,.45],l:[.42,1,-.1],ep:[-.6,-.7,-.1],el:[.35,-.5,-.8],lc:.4}],[.75,{}]],volley:[[-.5,{}],[-.22,{hy:.1,pel:[.16,-.18,0],ch:[.28,-.42,0],g:[-.46,1.32,.26],rd:[-.3,.9,-.1],rn:[-.15,.2,1],l:[.2,1.22,.42],ep:[-.6,-.8,-.3],lc:.3}],[0,{hy:.13,pel:[.18,-.02,0],ch:[.34,-.1,0],g:"C",rd:[-.55,.78,.22],rn:[.05,.25,1],l:[.28,1.18,.36],ep:[-.6,-.8,-.2],lc:.3}],[.16,{hy:.12,pel:[.18,.05,0],ch:[.34,.05,0],g:[-.24,1.12,.66],rd:[-.35,.55,.7],rn:[.2,.5,.85],l:[.24,1.14,.38],ep:[-.7,-.6,-.2]}],[.6,{}]],smash:[[-1.45,{}],[-1,{hy:.1,pel:[.02,-.8,0],ch:[-.04,-1.15,.05],g:[-.4,1.5,-.06],rd:[-.05,.95,-.2],rn:[-.86,0,.5],l:[.16,1.74,.44],ep:[-.9,-.45,-.4],el:[.7,-.3,.2],lc:.15}],[-.55,{hy:.21,pel:[.02,-.82,0],ch:[-.14,-1.18,.1],g:[-.5,1.66,-.14],rd:[.12,.9,-.34],rn:[-.88,.05,.45],l:[.1,1.96,.42],ep:[-.95,-.25,-.4],el:[.7,-.3,.2],lc:.1}],[-.3,{hy:.05,py:.2,pel:[-.04,-.6,0],ch:[-.18,-.92,.14],g:[-.5,1.9,-.16],rd:[.22,.55,-.76],rn:[-.9,.2,.35],l:[.18,2.06,.44],ep:[-.95,.05,-.2],el:[.7,-.3,.2],lc:.15}],[-.15,{hy:0,py:.36,pel:[-.04,-.34,0],ch:[-.16,-.56,.18],g:[-.4,2.08,-.16],rd:[.2,-.5,-.82],rn:[-.92,.1,.34],l:[.26,1.88,.42],ep:[-.8,.6,.1],el:[.7,-.4,.1],lc:.25}],[-.06,{hy:0,py:.43,pel:[0,-.12,0],ch:[-.05,-.24,.21],g:[-.34,2.34,0],rd:[.02,.42,-.8],rn:[-.62,.25,.72],l:[.32,1.62,.36],ep:[-.8,.5,.3],el:[.8,-.4,-.1],lc:.4}],[0,{hy:0,py:.45,pel:[.04,.05,0],ch:[.06,0,.22],g:"C",rd:[.08,.95,.22],rn:[0,-.24,.96],l:[.34,1.42,.28],ep:[-.8,.3,.3],el:[.8,-.4,-.2],lc:.5}],[.09,{hy:0,py:.4,pel:[.14,.18,0],ch:[.34,.3,.16],g:[-.18,2.16,.62],rd:[0,.1,1],rn:[0,-1,.1],l:[.32,1.3,.22],ep:[-.9,.2,.1],el:[.8,-.4,-.3],lc:.6}],[.24,{hy:.02,py:.16,pel:[.26,.34,0],ch:[.6,.56,.06],g:[.06,1.38,.66],rd:[.15,-.88,.42],rn:[.05,-.42,-.9],l:[.28,1.14,.2],ep:[-.95,.05,.1],lc:.6}],[.44,{hy:.18,py:0,pel:[.3,.4,0],ch:[.62,.66,0],g:[.26,.96,.44],rd:[.55,-.76,-.05],rn:[.25,.12,-.95],l:[.26,1.02,.22],ep:[-.9,-.2,.2],lc:.6}],[.8,{hy:.16,pel:[.26,.2,0],ch:[.48,.28,0],g:[.1,.96,.44],rd:[.7,.15,.2],rn:[.2,-.2,-.9],l:[.22,1.05,.34],ep:[-.8,-.4,0]}],[1.35,{}]]},E_=["hy","py","pel","ch","g","rd","rn","l","ep","el","lc"];T_=.262});function Ef(i,t){let e=new ke,n=new Ri,s=.262,r=.132,o=.128,a=[];for(let M=0;M<=60;M++){let g=-Math.PI*.8+M/60*Math.PI*1.6;a.push(new gt(s+Math.cos(g)*r,Math.sin(g)*o))}a.push(new gt(.085,.022),new gt(.085,-.022)),n.setFromPoints(a);for(let M=-5;M<=5;M++)for(let g=-5;g<=5;g++){let b=s+.008+(M+(g&1)*.5)*.0205,I=g*.0185;if(((b-s)/r)**2+(I/o)**2<.5){let A=new Ai;A.absarc(b,I,.0052,0,6.283,!0),n.holes.push(A)}}let l=new Ai;l.moveTo(.105,0),l.lineTo(.14,.03),l.quadraticCurveTo(.15,0,.14,-.03),l.closePath(),n.holes.push(l);let c=new zr(n,{depth:.026,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:10});c.translate(0,0,-.013);let u=document.createElement("canvas");u.width=u.height=512;let h=u.getContext("2d"),d=512/.32,m=M=>(M-.08)*d,p=M=>256-M*d;h.fillStyle="#101216",h.fillRect(0,0,512,512);for(let M=0;M<64;M++)for(let g=0;g<64;g++)h.fillStyle=(M+g)%2?"rgba(255,255,255,.035)":"rgba(0,0,0,.2)",h.fillRect(M*8,g*8,8,8);h.strokeStyle=i,h.lineWidth=20,h.beginPath(),h.ellipse(m(s),256,r*d-8,o*d-8,0,0,7),h.stroke(),h.fillStyle=i,h.beginPath(),h.moveTo(m(.15),p(-.12)),h.lineTo(m(.22),p(-.13)),h.lineTo(m(.4),p(.06)),h.lineTo(m(.4),p(.02)),h.lineTo(m(.4),p(.09)),h.closePath(),h.globalAlpha=.85,h.fill();let _=new zn(u);_.colorSpace=ze,_.wrapS=_.wrapT=cn,_.repeat.set(1/.32,1/.32),_.offset.set(-.08/.32,.5),_.anisotropy=8;let x=new ln({map:_,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),f=new ln({color:i,roughness:.35,clearcoat:.6}),v=new Nt(c,[x,f]);v.rotation.x=-Math.PI/2,e.add(v);let w=new kn(.0165,.0175,.165,14);w.rotateZ(-Math.PI/2),w.scale(1,1,.88);let y=new Nt(w,new Fe({color:15263976,roughness:.85}));y.position.x=.012,e.add(y);let T=new Nt(new kn(.02,.02,.012,14),f);return T.rotation.z=Math.PI/2,T.position.x=-.074,e.add(T),e.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0)}),e}function wf(){let i=new ln({color:13625402,roughness:.95,sheen:1,sheenColor:new Ut(15335280),emissive:10139680,emissiveIntensity:.35});i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <color_fragment>","vec3 o=normalize(vO); float a=atan(o.z,o.x); float d=abs(o.y-.55*sin(2.0*a)*sqrt(1.0-o.y*o.y*.6)); diffuseColor.rgb=mix(vec3(.93),diffuseColor.rgb,smoothstep(.045,.07,d)); float n=fract(sin(dot(floor(o*90.0),vec3(12.9,78.2,37.7)))*43758.5); diffuseColor.rgb*=.82+.3*n;")};let t=new Nt(new Qn(.0335,40,28),i);return t.castShadow=!0,t}var Tf=Wi(()=>{ui()});var Pf={};$f(Pf,{APEX:()=>dn,EV:()=>pn,Film:()=>ho,K:()=>K,SHOTS:()=>nr,START_RANK:()=>Cf,actionAt:()=>uo,ballAt:()=>co,rankAt:()=>sr,shotAt:()=>ir});function co(i,t=Se()){if(i<=pn[0].t){let n=Te(pn[0].t-.45,pn[0].t,i);return t.set(-.05-.4*n,1.12+.1*n+Math.sin(n*3.14)*.12,-4.75+.15*n)}for(let n=1;n<pn.length;n++)if(i<=pn[n].t){let s=pn[n-1],r=pn[n];if(r.b){let o=Qe(s.t,r.t,r.b[0]),a=Se(r.b[1],.0335,r.b[2]);return i<o?yh(s.p,a,s.t,o,i,t):yh(a,r.p,o,r.t,i,t)}return yh(s.p,r.p,s.t,r.t,i,t)}if(i<ds)return t.lerpVectors(us,fn,(i-11.75)/(ds-11.75));let e=i-ds;return t.set(fn.x-.1*e,fn.y+33.5*e-.5*Cl*e*e,fn.z-5.6*e)}function Rf(i,t){let e=i.length;if(t<=i[0][0])return i[0][1].slice();if(t>=i[e-1][0])return i[e-1][1].slice();let n=0;for(;i[n+1][0]<t;)n++;let[s,r]=i[n],[o,a]=i[n+1],l=i[Math.max(0,n-1)],c=i[Math.min(e-1,n+2)],u=o-s,h=(t-s)/u;return r.map((d,m)=>{let p=n?(a[m]-l[1][m])/(o-l[0]):0,_=n+2<e?(c[1][m]-d)/(c[0]-s):0;return(2*h**3-3*h*h+1)*d+(h**3-2*h*h+h)*u*p+(-2*h**3+3*h*h)*a[m]+(h**3-h*h)*u*_})}function sr(i){let t=lo((i-K.count0)/(K.count1-K.count0),0,1);if(t>=1)return 1;let e=Math.pow(t,1.55);return Math.max(1,Math.round(Math.exp(Qe(Math.log(Cf),0,e*1)+(1-t)*0)))}var Se,lo,Qe,Cf,bh,Af,tr,er,Mh,ao,us,fn,ds,pn,Cl,yh,dn,Sh,Rl,K,R_,nr,ir,uo,ho,C_,Pl=Wi(()=>{ui();xh();bf();Tf();Se=(i,t,e)=>new z(i,t,e),lo=Mn.clamp,Qe=Mn.lerp,Cf=10534,bh="blond",Af=[0,-5.2],tr=[-2.3,5.6],er=[2.3,5.6],Mh=bh=="blond"?1:-1,ao=(i,t)=>Se(i,t,-4.6),us=Se(Mh+.2,2.8,6.05),fn=Se(1.95,.034,-3.4),ds=12.05,pn=[{t:1,p:ao(-.45,1.22),who:"coach",type:"volley"},{t:2.35,p:Se(tr[0]+.78,.86,5.12),who:"dark",type:"fore",b:[.62,-1.75,3.3]},{t:3.35,p:ao(-.5,1.32),who:"coach",type:"volley"},{t:4.6,p:Se(er[0]-.52,.95,5.08),who:"blond",type:"back",b:[.62,1.5,3.2]},{t:5.6,p:ao(-.42,1.28),who:"coach",type:"volley"},{t:6.55,p:Se(tr[0]+.5,1.36,4.98),who:"dark",type:"volley"},{t:7.4,p:ao(-.5,1.36),who:"coach",type:"volley"},{t:8.7,p:Se(er[0]+.78,.86,5.12),who:"blond",type:"fore",b:[.62,2.6,3.3]},{t:9.7,p:ao(-.45,1.12),who:"coach",type:"volley"},{t:11.75,p:us,who:bh,type:"smash"}],Cl=9.81,yh=(i,t,e,n,s,r)=>{let o=n-e,a=s-e,l=(t.y-i.y)/o+.5*Cl*o;return r.set(i.x+(t.x-i.x)*a/o,i.y+l*a-.5*Cl*a*a,i.z+(t.z-i.z)*a/o)},dn=Se(0,0,0);Sh=ds+33.5/Cl;co(Sh,dn);Rl=(i,t)=>{let e=0;if(t<=i[0][0])return i[0][1];for(;e<i.length-1&&i[e+1][0]<t;)e++;if(e>=i.length-1)return i.at(-1)[1];let n=(t-i[e][0])/(i[e+1][0]-i[e][0]);return Qe(i[e][1],i[e+1][1],n)},K={count0:2,count1:10,open:11.4,power:16.3,s2:23.4,s3:27.6,s4:31.2,s5:34.8,s6:37.8,hit:44.6,chase:45.35,floor:46.05,out:47.25,apex:50.7,end:64},R_=[[K.s6,9.55],[39.9,11],[41.3,11.24],[42.7,11.46],[43.9,11.62],[K.hit,11.75],[K.chase,11.875],[K.floor,ds],[K.floor+.55,12.3],[K.apex,Sh],[72,Sh+1]],nr=[{t:0,a:i=>i-17},{t:K.s2,a:i=>1.55+(i-K.s2)*1},{t:K.s3,a:i=>1.55+(i-K.s3)*.44},{t:K.s4,a:i=>3.85+(i-K.s4)*.43},{t:K.s5,a:i=>6.25+(i-K.s5)*1},{t:K.s6,a:i=>Rl(R_,i)}],ir=i=>{let t=0;for(;t<nr.length-1&&i>=nr[t+1].t;)t++;return t},uo=i=>nr[ir(i)].a(i);ho=class{constructor(t,e,n){Object.assign(this,{scene:t,W:null,T:e,q:n}),this.actors={},this.cam=new Ze(35,1,.08,3e3),this.S={dof:[0,5,0],mb:0,t:0,exp:1,fade:1,flash:0,shock:0,shockP:[.5,.5],tint:[1,1,1],bloom:.1},this.ball=wf(),t.add(this.ball),this.fx(),this.date()}adopt(t,e){this.W=t;let n={dark:{moves:[[-99,-98,tr[0],tr[1],Math.PI]],ph:0},blond:{moves:[[-99,-98,er[0],er[1],Math.PI]],ph:2},coach:{moves:[[-99,-98,Af[0],Af[1],0]],ph:4,ready:{hy:.05,ch:[.2,-.05,0],pel:[.1,0,0]}}};n[bh].moves.push([9.75,11,Mh,6.4,Math.PI]);let s={dark:"#d9f04a",blond:"#f05a3c",coach:"#dfe5ee"};for(let r in e){let o=e[r],a={...n[r],rig:new Al(o),ch:o,hits:pn.filter(l=>l.who==r).map(l=>({t:l.t,type:l.type,ball:l.p}))};a.rk=Ef(s[r]),o.root.add(a.rk),t.inside.add(o.root),this.actors[r]=a}}fx(){let e=new ve;this.tr={n:40,p:new Float32Array(240),a:new Float32Array(80)};let n=[];for(let r=0;r<39;r++){let o=r*2;n.push(o,o+1,o+2,o+1,o+3,o+2)}e.setIndex(n),e.setAttribute("position",new oe(this.tr.p,3)),e.setAttribute("a",new oe(this.tr.a,1)),this.trail=new Nt(e,new me({transparent:!0,depthWrite:!1,side:2,blending:hn,uniforms:{k:{value:1}},vertexShader:"attribute float a; varying float v; void main(){v=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float v; uniform float k; void main(){gl_FragColor=vec4(mix(vec3(.75,1.,.12),vec3(1.,1.,.8),v)*v*v*k,1.);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=12,this.scene.add(this.trail);let s=(r,o,a,l,c)=>{let u=new Float32Array(r*3),h=new Float32Array(r);for(let p=0;p<r;p++){let _=Math.random()*6.283,x=o?Math.pow(Math.random(),1.6)*1.2:Math.acos(2*Math.random()-1)-Math.PI/2,f=a*(.25+Math.random());u.set([Math.cos(_)*Math.cos(x)*f,Math.sin(x)*f,Math.sin(_)*Math.cos(x)*f],p*3),h[p]=Math.random()}let d=new ve;d.setAttribute("position",new oe(u,3)),d.setAttribute("s",new oe(h,1));let m=new Kn(d,new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:{o:{value:Se()},t:{value:0},uPx:{value:900},c:{value:new Ut(...l)},g:{value:c}},vertexShader:"attribute float s; uniform vec3 o; uniform float t,uPx,g; varying float a; void main(){ float d=(1.-exp(-t*2.6))/2.6; vec3 p=o+position*d; p.y=max(p.y-g*t*t*.5,.01); vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; a=max(0.,1.-t/(.5+s*1.1)); gl_PointSize=clamp((.012+.02*s)*uPx/-m.z,1.,22.); }",fragmentShader:"varying float a; uniform vec3 c; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*a*a*exp(-d*d*3.),1.);}"}));return m.frustumCulled=!1,m.visible=!1,this.scene.add(m),m};this.sparks=s(420,!1,9,[3,3.4,1],4),this.dustB=s(900,!0,8,[.9,.85,.7],7),this.ringM=new Nt(new De(1,1),new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:{t:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform float t; void main(){float r=length(v); float w=1.-exp(-t*3.2); float a=exp(-pow((r-w)*18.,2.))*exp(-t*2.6)*1.5+exp(-r*r*60.)*exp(-t*5.)*1.5; gl_FragColor=vec4(vec3(.85,1.,.35)*a*smoothstep(1.,.9,r),1.);}"})),this.ringM.rotation.x=-Math.PI/2,this.ringM.position.set(fn.x,.02,fn.z),this.ringM.scale.setScalar(11),this.ringM.visible=!1,this.scene.add(this.ringM)}date(){let t=document.createElement("canvas");t.width=2048,t.height=720;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2048,720),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font='900 470px "SofiaXC"',e.fillText("7. Januar",1024,405),e.font='850 196px "SofiaXC"',e.fillText("oder wann immer du kannst",1024,640);let n=e.getImageData(0,0,2048,720).data,s=[],r=2048,o=0;for(let p=0;p<720;p+=1)for(let _=0;_<2048;_+=1)n[(p*2048+_)*4]>128&&(s.push(_,p),_<r&&(r=_),_>o&&(o=_));this.textW=o-r;let a=this.q.date,l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*2),h=s.length/2;for(let p=0;p<a;p++){let _=Math.floor((p+Math.random())/a*h)*2;l.set([(s[_]-1024+Math.random())/this.textW,(235-s[_+1]+Math.random())/this.textW,(Math.random()-.5)*.012],p*3);let x=Math.random()*6.283,f=2*Math.random()-1,v=Math.sqrt(1-f*f),w=.55+.45*Math.random();c.set([Math.cos(x)*v*w,Math.sin(x)*v*w,f*w],p*3),u.set([Math.random(),Math.random()],p*2)}let d=new ve;d.setAttribute("position",new oe(l,3)),d.setAttribute("d",new oe(c,3)),d.setAttribute("s",new oe(u,2)),this.dateU={t:{value:0},w:{value:100},o:{value:dn.clone()},c:{value:Se()},uPx:{value:900}},this.dateP=new Kn(d,new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:this.dateU,vertexShader:"attribute vec3 d; attribute vec2 s; uniform float t,w,uPx; uniform vec3 o,c; varying vec3 vC; void main(){ float e=1.-exp(-t*2.4); vec3 b=o+d*e*w*.44; b.y-=t*t*1.1; b+=vec3(sin(t*2.+s.x*40.),cos(t*1.7+s.y*40.),sin(t*1.3+s.x*20.))*w*.004*t; float u=clamp((t-.9-s.x*.9)/2.0,0.,1.); u=u*u*u*(u*(u*6.-15.)+10.); vec3 q=c+position*w; vec3 mid=mix(b,q,u); mid+=vec3(-(q.y-b.y),q.x-b.x,0.)*sin(u*3.1416)*.10; mid+=vec3(sin(t*1.1+s.x*60.),cos(t*.9+s.y*60.),0.)*w*.0006*u; vec4 m=viewMatrix*vec4(mid,1.); gl_Position=projectionMatrix*m; float tw=.65+.6*pow(.5+.5*sin(t*(2.+s.y*5.)+s.x*80.),4.); float inb=exp(-t*3.)*4.; vec3 g1=mix(vec3(1.,.50,.10),vec3(1.,.82,.45),s.y); g1=mix(g1,vec3(.80,1.,.22),step(.90,s.x)); vC=g1*(tw*mix(1.0,.62,u)+inb); float sz=mix(.0044,.0036,u)*w*(.6+.7*s.y); gl_PointSize=clamp(sz*uPx/-m.z,1.4,30.); }",fragmentShader:"varying vec3 vC; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*(exp(-d*d*5.)+.8*exp(-d*d*28.))*smoothstep(1.,.8,d),1.);}"})),this.dateP.frustumCulled=!1,this.dateP.renderOrder=15,this.dateP.visible=!1,this.scene.add(this.dateP);let m=new zn(t);m.generateMipmaps=!0,this.solid=new Nt(new De(2048/this.textW,720/this.textW),new me({transparent:!0,depthWrite:!1,blending:hn,uniforms:{m:{value:m},a:{value:0},t:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D m; uniform float a,t; void main(){float k=texture2D(m,v).r; float sw=exp(-pow((v.x-fract(t*.16)*1.8+.4+v.y*.12)*9.,2.)); gl_FragColor=vec4(mix(vec3(1.,.40,.07),vec3(1.,.74,.30),smoothstep(.2,.8,v.y))*k*a*(.55+1.3*sw),1.);}"})),this.solid.geometry.translate(0,-125/this.textW,0),this.solid.renderOrder=14,this.solid.visible=!1,this.scene.add(this.solid)}fov(t,e=1){let n=this.cam.aspect,s=n<1.5?Math.min(2.2,Math.pow(1.5/n,.55*e)):1;this.cam.fov=2*Math.atan(Math.tan(t*Math.PI/360)*s)*180/Math.PI,this.cam.updateProjectionMatrix()}gateDist(t=34){let e=Math.tan(t*Math.PI/360)*this.cam.aspect;return Math.max(10.2,5.4/(2*e*.86))}setPx(t){let e=t/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n of[...this.W?[this.W.phones,this.W.dust,this.W.snow]:[],this.sparks,this.dustB,this.dateP])n.material.uniforms.uPx.value=e}look(t,e,n=0,s=0,r=0,o=!1){let a=this.cam,l=s*.05;a.position.set(t[0]+(Math.sin(r*1.7)+.5*Math.sin(r*3.9+1))*l,t[1]+(Math.sin(r*1.3+2)+.5*Math.sin(r*4.3))*l,t[2]+Math.sin(r*1.1+4)*l),o?a.up.set(Math.sin(n),0,-Math.cos(n)):a.up.set(Math.sin(n),Math.cos(n),0),a.lookAt(e[0]+Math.sin(r*2.1+1)*l*.5,e[1]+Math.sin(r*1.9)*l*.5,e[2]),a.updateMatrixWorld()}gate(t,e,n){let s=this.S,r=this.W;we.uT.value=t,this.fov(34,0),r&&(r.inside.visible=r.outside.visible=r.sky.visible=r.snow.visible=!1),this.T.root.visible=!0,this.ball.visible=this.trail.visible=this.dateP.visible=this.solid.visible=this.sparks.visible=this.dustB.visible=this.ringM.visible=!1,this.scene.environmentIntensity=.25,this.T.set({lamps:e,open:0,on:n,t});let o=this.gateDist();this.look([Math.sin(t*.11)*.35,1.75+Math.sin(t*.17)*.06,Vn+o],[0,2.18,Vn],0,.25,t),Object.assign(s,{dof:[26,o,7],mb:0,t,exp:1.15,fade:1,flash:0,shock:0,bloom:.11})}update(t,e){let{W:n,S:s}=this,r=this.cam,o=ir(t),a=uo(t);we.uT.value=t+20,s.t=t,s.flash=0,s.shock=0,s.fade=1,s.exp=1,s.tint=[1,1,1],s.bloom=.1,s.dof=[0,5,0],this.T.root.visible=t<K.floor+.25,n.inside.visible=t>K.open-.05&&t<K.end+99,n.outside.visible=t>K.floor+.35,n.sky.visible=t>15,n.snow.visible=t>15,n.crowd.forEach(f=>f.visible=t<K.apex+2.6),r.near=t>K.out?1:.08,r.updateProjectionMatrix();let l=0,c=1;if(t<K.power+1.4){c=.07;for(let f=0;f<4;f++){let v=t-K.power-f*.33;v>0&&(c+=.2325*(v<.07?1.6:1))}}t>K.s6&&t<K.hit&&(c=Qe(1,.92,Te(K.s6,42,t))),n.power(c),t>K.floor+.65&&n.power(.9),this.scene.environmentIntensity=t<K.power?.16:.75*c,we.uEx.value=t<14?.2:Rl([[14,.5],[19,1],[24,.45],[37,.5],[40,.12],[44.5,.05],[44.9,1],[60,1]],t);let u=Math.max(0,lo((t-K.count0)/(K.count1-K.count0),0,1));this.T.set({lamps:t<K.open?1+8.2*Te(.3,K.count1,t):9,open:C_((t-K.open-.35)/2.9),on:t<K.open?.8+.5*u:1.25*(t>15?1-Te(15,17,t):1),warm:1-Te(K.count1,K.open+1,t)*.75,t}),n.tick(t+3);let h=co(a),d=t>14&&t<K.out+.2;for(let f in this.actors){let v=this.actors[f];v.ch.root.visible=d,d&&(v.smile=f=="coach"?.25:t>K.s5&&t<K.s6?.9:f=="blond"?.7:.4,v.look=null,_h(v,a,h),v.rk.position.copy(v.rig.gripW),v.rk.quaternion.copy(v.rig.gripQ))}this.ball.visible=t>14&&t<K.apex,this.ball.position.copy(h),this.ball.rotation.set(a*9,a*5,0);{let f=r.position.distanceTo(h);this.ball.scale.setScalar(t>K.out?2.6:1.12+Te(6,26,f)*.9),this.ball.material.emissiveIntensity=t>K.out?1.6:.35}let m=[h.x,h.y,h.z];if(o==0){let f=this.gateDist(),v=Vn+f;l=Te(6,K.count1,t)*.1+(t>K.count1&&t<K.count1+.5?.5*(1-(t-K.count1)*2):0)+(t>K.open&&t<K.open+3.1?.22:0);let y=M=>Vn+M,T=Rf([[0,[.55,1.45,v+1.2,0,2.3,Vn]],[K.count1,[0,1.75,y(f*.8),0,2.45,Vn]],[K.open+.6,[0,1.72,y(f*.78),0,2.3,Vn-2]],[13.6,[0,1.65,y(f*.42+.8),0,1.9,Vn-12]],[15.2,[0,1.6,29,0,1.6,10]],[16.4,[0,1.75,20.5,0,1.7,0]],[17.5,[-.2,3.6,15.4,0,1.9,-2]],[18.7,[-2.2,7.2,10.6,0,1.6,-2]],[20.6,[-9.5,9.6,2,.2,1.2,0]],[22.3,[-11.6,7.4,-7.5,.6,1.2,1.2]],[K.s2,[-10.2,5.8,-11.5,.6,1.3,2]]],t);this.fov(Rl([[0,34],[K.count1,34],[14,38],[17,46],[21,42],[K.s2,38]],t),t<13?0:1),this.look(T,T.slice(3),t>17?Math.sin((t-17)*.5)*.05:0,.35,t),s.dof=t<K.open+1?[30,r.position.z-Vn,8]:[14,24,4],s.exp=t<14.5?1.12:Rl([[14.5,1.12],[16.4,1.35],[17.6,.95],[19,.88]],t),t>K.count1&&t<K.count1+.3&&(s.flash=.2*(1-(t-K.count1)/.3))}else if(o==1){let f=(t-K.s2)/(K.s3-K.s2);r.aspect<1.2?(this.fov(44),this.look([.8-1.6*f,1.5+1.2*f,15.2-.5*f],[0,1.4,0],0,.6,t),s.dof=[30,9.6,6]):(this.fov(44,.8),this.look([1-2*f,.62+.75*f,9.55-.35*f],[.25-.5*f,1.22,-1],.02-.04*f,.6,t),s.dof=[30,4.4,8]),s.exp=.95}else if(o==2){let f=(t-K.s3)/(K.s4-K.s3);this.fov(21),this.look([tr[0]+2.9-.9*f,1.32+.1*f,1.55+.1*f],[tr[0]+.22,1.3,5.55],.02,.5,t),s.dof=[62,4.1,15],s.exp=.92}else if(o==3){let f=(t-K.s4)/(K.s5-K.s4);this.fov(21),this.look([er[0]-3+1*f,1.45-.1*f,1.7-.15*f],[er[0]-.18,1.32,5.55],-.02,.5,t),s.dof=[62,4.3,15],s.exp=.92}else if(o==4){let f=(t-K.s5)/(K.s6-K.s5);this.fov(31),this.look([1.55-.7*f,1.95-.1*f,-7.6+.5*f],[-.05,1.12,5],0,.6,t),s.dof=[34,11.5,11],s.exp=.95}else if(t<K.chase){let f=t-K.s6,v=Rf([[K.s6,[0]],[40,[.32]],[42.4,[.66]],[K.hit,[.96]],[K.chase,[1.02]]],t)[0],w=Te(0,1,v),y=Qe(-1.72,1.02,w),T=Qe(5,3.7,Te(0,.75,v)),M=Qe(.55,1,w),g=Mh,b=6.3,I=Qe(1.6,2.02,Te(.2,.8,v));this.fov(Qe(36,40,w)),this.look([g+Math.sin(y)*T,M,b-Math.cos(y)*T],[g+.05,I,b-.1],.07*Math.sin(v*3),.5,t),s.dof=[50,T-.1,13],s.exp=.95,s.tint=[Qe(1,.93,w),1,Qe(1,1.07,w)],l=Te(43.6,K.hit,t)*.05+(t>K.hit?.5*Math.exp(-(t-K.hit)*5):0)}else{if(t<K.floor){let f=(t-K.chase)/(K.floor-K.chase),v=Te(0,1,f),w=fn.clone().sub(us).normalize(),y=Se(.55,.22,0),T=h.clone().addScaledVector(w,-Qe(1.5,1.25,f)).add(y);T.y=Math.max(T.y,.25),this.fov(Qe(44,56,v));let M=h.clone().addScaledVector(w,2.5);this.look([T.x,T.y,T.z],[M.x,M.y,M.z],.1*v,0,t),s.dof=[16,1.6,9],l=.1}else if(t>=K.out&&t<K.apex){let f=(t-K.out)/(K.apex-K.out),v=Te(0,1,f);this.fov(Qe(64,50,v));let w=Se(h.x+1.1-.5*v,h.y+3.4+.8*v,h.z+1.9+.8*v),y=Se(h.x,h.y,h.z).lerp(Se(0,0,-3),.22-.1*v);this.look([w.x,w.y,w.z],[y.x,y.y,y.z],.95-.8*f,0,t,!0),s.dof=[10,4.5,4],l=.05*(1-f)}else if(t<K.apex){let f=t-K.floor,v=Te(0,1.1,f),w=Qe(1.55,3.6,Te(0,2.2,f)),y=Se(fn.x+.62,.42,fn.z+1.35),T=Se(h.x+.5,h.y-w*.92,h.z+w*.75+.6),M=y.lerp(T,Te(.08,.85,f));this.fov(Qe(56,62,v)-12*Te(2.4,4.6,f));let g=h.clone().add(Se(0,1.2*Te(0,1,f),0));this.look([M.x,M.y,M.z],[g.x,g.y,g.z],.1+f*.1-.55*Te(1.5,4.6,f),0,t),s.dof=[6,3,4],l=.35*Math.exp(-f*2.2)+.03}else this.finale(t);s.exp=t>K.floor+.85?1.12:.95}let p=t-K.hit,_=t-K.floor;p>=0&&p<1.2&&(s.flash=.2*Math.exp(-p*18),s.shock=p*1.3,s.shockP=this.proj(us)),_>=0&&_<1.2&&(s.flash=.32*Math.exp(-_*16),s.shock=_*1.4,s.shockP=this.proj(fn));let x=(f,v,w,y)=>{f.visible=y,f.material.uniforms.o.value.copy(v),f.material.uniforms.t.value=w};x(this.sparks,us,p*.55,p>0&&p<2),x(this.dustB,fn,_,_>0&&_<2.5),this.ringM.visible=_>0&&_<2.5,this.ringM.material.uniforms.t.value=_,we.uFlash.value=(p>0?7*Math.exp(-p*5):0)+(_>0?6*Math.exp(-_*5):0),we.uFlashP.value.copy(_>0?fn:us),n.flash.intensity=we.uFlash.value*3.5,n.flash.position.copy(_>0?Se(fn.x,1.6,fn.z):us);{let f=a>11.75?1:.55,v=a>ds?.38:a>11.75?.16:.13,w=this.tr.n,y=Se(),T=Se(),M=Se();this.trail.visible=this.ball.visible&&a>1,this.trail.material.uniforms.k.value=a>ds?.6:a>11.75?.9:.42;for(let g=0;g<w;g++){let b=1-g/(w-1),I=a-b*v;co(I,y),co(I+.004,T),M.copy(T).sub(y).cross(Se().copy(r.position).sub(y)).normalize().multiplyScalar(.026*Math.min(1,r.position.distanceTo(y)/1.6)*(1-b*.85)*this.ball.scale.x);let A=g*6;this.tr.p.set([y.x+M.x,y.y+M.y,y.z+M.z,y.x-M.x,y.y-M.y,y.z-M.z],A),this.tr.a[g*2]=this.tr.a[g*2+1]=(1-b)*(!(a>11.75)||I>11.75?1:0)}this.trail.geometry.attributes.position.needsUpdate=this.trail.geometry.attributes.a.needsUpdate=!0}l>0&&(r.rotateZ(Math.sin(t*41)*.01*l),r.rotateX((Math.sin(t*53+1)+Math.sin(t*31))*.012*l),r.rotateY((Math.sin(t*47+2)+Math.sin(t*29))*.01*l),r.updateMatrixWorld());for(let f=1;f<nr.length;f++){let v=t-nr[f].t;v>=0&&v<.1&&(s.flash=Math.max(s.flash,.035))}s.mb=e>0?Math.min(3,1/48/e)*(t>K.hit?.9:1):0}poseOnly(t,e,n){_h(t,e,n),t.rk.position.copy(t.rig.gripW),t.rk.quaternion.copy(t.rig.gripQ),t.ch.root.updateMatrixWorld(!0)}proj(t){let e=t.clone().project(this.cam);return e.z<1?[lo(e.x*.5+.5,-.2,1.2),lo(e.y*.5+.5,-.2,1.2)]:[.5,.5]}finale(t){let e=t-K.apex,n=this.S;this.fov(42,.55);let s=this.cam,r=Math.tan(s.fov*Math.PI/360),o=r*s.aspect,a=150,l=Math.min(150,2*a*o*.8),c=1-Math.exp(-e*1.05),u=Te(0,3.4,e),h=Se(0,dn.y+(s.aspect<1?14:8),dn.z),d=[Math.sin(e*.07)*9,86+e*.35,dn.z+a-e*.5],m=[dn.x+.6,dn.y+4.2,dn.z+2.7],p=Te(0,1,Math.min(1,e/3.3))*.55+c*.45,_=m.map((f,v)=>Qe(f,d[v],p)),x=Se(dn.x,dn.y,dn.z).lerp(Se(0,0,-3),.12).lerp(Se(0,h.y-24-(s.aspect<1?8:0),dn.z),Te(0,3.2,e));this.look(_,[x.x,x.y,x.z],0,.3,t),this.dateP.visible=!0,this.dateU.t.value=e,this.dateU.w.value=l,this.dateU.o.value.copy(dn),this.dateU.c.value.copy(h),this.solid.visible=e>2.6,this.solid.position.copy(h),this.solid.scale.setScalar(l),this.solid.material.uniforms.a.value=Te(2.6,4.6,e)*1.25,this.solid.material.uniforms.t.value=e,n.dof=[0,5,0],n.flash=.5*Math.exp(-e*7),n.shock=e<.75?e*1.3:0,n.shockP=[.5,.5],n.bloom=.13}},C_=i=>{i=lo(i,0,1);let t=i<.1?i*.25:.025+.975*Te(.1,1,i);return i<=0?0:t}});ui();var di={target:"2026-12-24T18:00:00+01:00",password:"Danke",solution:["Marvin","Eckert"],pdf:"assets/Spiel_Satz_und_Mord.pdf",pdfName:"Spiel_Satz_und_Mord.pdf"};xh();ui();var x_={f4:Float32Array,i2:Int16Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,u4:Uint32Array};async function vf(i,t,e){let[n,s,r]=await Promise.all([fetch(`${i}${t}.json`).then(o=>o.json()),fetch(`${i}${t}.bin`).then(o=>new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new kr().loadAsync(`${i}${t}.jpg`)]);return r.colorSpace=ze,r.anisotropy=8,e&&e(),{j:n,b:s,tex:r,name:t}}var hs=(i,t,e,n)=>new oe(new x_[t[2]](i,t[0],t[1]),e,n);function xf(i,t,e=!0){let n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=t(o,r,i);n.set([a[0],a[1],a[2],a[3]??255],(r*i+o)*4)}let s=new bi(n,i,i);return s.wrapS=s.wrapT=e?Mi:cn,s.magFilter=Je,s.minFilter=Gn,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var vh,_f;function yf(){if(vh)return;vh=xf(64,(r,o,a)=>{let l=Math.PI*2/16,c=Math.sin((r+Math.floor(o/8)%2*8)*l)*.5+.5,u=Math.sin(o*l*2)*.5+.5,h=255*(.35+.65*c*u);return[h,h,h]});let i=[],t=256,e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<t*t;r++)i.push(n());let s=(r,o)=>i[(o+t)%t*t+(r+t)%t];_f=xf(t,(r,o)=>{let a=0;for(let l=-1;l<2;l++)for(let c=-1;c<2;c++)a+=s(r+c,o+l)/9;return a=128+(a-.5)*520,a=Math.max(0,Math.min(255,a)),[a,a,a]})}function v_(i){yf();let t=new ln({map:i,roughness:.52,specularIntensity:.55,bumpMap:_f,bumpScale:.16,sheen:.25,sheenRoughness:.5,sheenColor:new Ut(.6,.25,.18),clearcoat:.1,clearcoatRoughness:.38});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <bumpmap_pars_fragment>",te.bumpmap_pars_fragment.replaceAll("vBumpMapUv","(vBumpMapUv*14.0)")).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
 radiance *= vec3(.62,.50,.42); irradiance *= vec3(.88,.60,.44);`).replace("#include <lights_physical_pars_fragment>",te.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
         { float nl = dot( geometryNormal, directLight.direction ); vec3 w = vec3(0.42,0.16,0.09);
           vec3 wrap = clamp((vec3(nl)+w)/(1.0+w),0.0,1.0) - vec3(clamp(nl,0.0,1.0));
           reflectedLight.directDiffuse += max(wrap,0.0)*directLight.color*BRDF_Lambert( material.diffuseContribution )*1.1; }`))},t.customProgramCacheKey=()=>"skin",t}function Tl(i){yf();let t=new ln({color:i.color,roughness:i.rough??.82,specularIntensity:.35,side:Ne,bumpMap:vh,bumpScale:i.bump??.5,sheen:.5,sheenRoughness:.55,sheenColor:new Ut(i.sheen??8952251)});return t.onBeforeCompile=e=>{e.uniforms.uA={value:new Ut(i.accent??i.color)},e.uniforms.uK={value:i.kind||0},e.uniforms.uH={value:i.h||1.8},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest; attribute vec3 aEdge; varying vec3 vEdge;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vEdge = aEdge;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; varying vec3 vEdge; uniform vec3 uA; uniform float uK; uniform float uH;`).replace("#include <bumpmap_pars_fragment>",te.bumpmap_pars_fragment.replaceAll("vBumpMapUv","(vBumpMapUv*110.0)")).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 p = vRest; float aa = fwidth(p.y)+1e-5;
          if (uK < .5) { // shirt: contrast cuffs, collar rib, side panels
            vec3 w = fwidth(vEdge)+1e-4; float cuff = 1.0-smoothstep(.20-w.x,.20+w.x,vEdge.x); float line = smoothstep(.27,.27+w.x,vEdge.x)*(1.0-smoothstep(.33,.33+w.x,vEdge.x));
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, max(cuff*.0,line)); diffuseColor.rgb = mix(diffuseColor.rgb, uA, 1.0-smoothstep(.17-w.y,.17+w.y,vEdge.y));
            float hem = smoothstep(.02,.0,abs(vEdge.z-.35)); diffuseColor.rgb *= 1.0-.25*hem;
          } else if (uK < 1.5) { // shorts: side stripe
            float ax = abs(p.x); float s2 = smoothstep(.007+aa,.007-aa, abs(p.z-.004)) * step(.12,ax);
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, s2);
          } else if (uK < 2.5) { // shoe: sole / upper / collar
            float sole = smoothstep(.026+aa,.026-aa,p.y + .10*max(0.0,-p.z+.0)*0.0);
            float band = smoothstep(.0025+aa,.0025-aa,abs(p.y-.012));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), sole); diffuseColor.rgb = mix(diffuseColor.rgb, uA, band);
            float st = smoothstep(.006,.004,abs(fract((p.z-p.y*.8)*22.0)-.5)*.045) * step(.034,p.y)*step(p.y,.075)*step(-.02,p.z)*step(p.z,.09);
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, st*.9);
          } }`),i.kind==2&&(e.fragmentShader=e.fragmentShader.replaceAll("(vBumpMapUv*110.0)","(vBumpMapUv*60.0)"))},t.customProgramCacheKey=()=>"cloth"+(i.kind||0),t}function __(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#cfc4ba",e.fillRect(0,0,256,256);let n=e.createRadialGradient(128,128,40,128,128,128);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(150,60,50,.45)"),e.fillStyle=n,e.fillRect(0,0,256,256);let s=54;n=e.createRadialGradient(128,128,18,128,128,s),n.addColorStop(0,i[0]),n.addColorStop(.75,i[1]),n.addColorStop(1,"#15110f"),e.fillStyle=n,e.beginPath(),e.arc(128,128,s,0,7),e.fill(),e.globalAlpha=.35;for(let o=0;o<90;o++){let a=o/90*6.283;e.strokeStyle=o%2?"#fff":"#000",e.lineWidth=.8,e.beginPath(),e.moveTo(128+Math.cos(a)*22,128+Math.sin(a)*22),e.lineTo(128+Math.cos(a)*48,128+Math.sin(a)*48),e.stroke()}e.globalAlpha=1,e.fillStyle="#050505",e.beginPath(),e.arc(128,128,21,0,7),e.fill();let r=new zn(t);return r.colorSpace=ze,new ln({map:r,color:13156536,roughness:.18,clearcoat:1,clearcoatRoughness:.03})}function Mf(i,t){let{j:e,b:n,tex:s}=i,r=new ke;r.name=i.name;let o=e.top,a=e.bones.map(x=>{let f=new Hs;return f.name=x.name,f}),l={};e.bones.forEach((x,f)=>{l[x.name]=a[f];let v=x.parent>=0?e.bones[x.parent].head:[0,0,0];a[f].position.set(x.head[0]-v[0],x.head[1]-v[1],x.head[2]-v[2]),(x.parent>=0?a[x.parent]:r).add(a[f])}),r.updateMatrixWorld(!0);let c=new Ar(a),u={body:v_(s),shirt:Tl({color:t.shirt,accent:t.accent,kind:0,h:o,sheen:t.sheen}),shorts:Tl({color:t.shorts,accent:t.accent,kind:1,rough:.7}),shoe:Tl({color:t.shoe,accent:t.shoeAccent,kind:2,rough:.55,bump:.25}),sock:Tl({color:15329770,kind:3}),teeth:new ln({color:15130322,roughness:.3}),tongue:new Fe({color:8007728,roughness:.5}),lash:new Fe({color:t.lash??1182729,roughness:.9,side:Ne,transparent:!0,opacity:.55}),hair:new ln({vertexColors:!0,roughness:.46,side:Ne,specularIntensity:.6,sheen:.4,sheenRoughness:.35,sheenColor:new Ut(t.hairSheen??8939076)})},h={},d;for(let x in e.parts){let f=e.parts[x],v=new ve;{let y=new Uint16Array(n,f.pos[0],f.pos[1]),T=new Float32Array(y.length),[M,g]=f.q;for(let b=0;b<y.length;b++)T[b]=M[b%3]+y[b]/65535*g[b%3];v.setAttribute("position",new oe(T,3))}v.setAttribute("normal",hs(n,f.nor,3,!0)),v.setIndex(hs(n,f.idx,1)),!f.bone&&x!="body"&&v.setAttribute("aEdge",f.col?hs(n,f.col,3,!0):new oe(new Uint8Array(f.pos[1]).fill(255),3,!0)),f.uv&&v.setAttribute("uv",hs(n,f.uv,2)),f.col&&f.bone&&v.setAttribute("color",hs(n,f.col,3,!0));let w;if(f.bone){w=new Nt(v,u[x]);let y=e.bones.find(T=>T.name==f.bone).head;w.position.set(-y[0],-y[1],-y[2]),l[f.bone].add(w)}else v.setAttribute("skinIndex",hs(n,f.si,4)),v.setAttribute("skinWeight",hs(n,f.sw,4,!0)),f.mor&&(v.morphAttributes.position=Object.values(f.mor).map(y=>new oe(Float32Array.from(new Int16Array(n,y[0],y[1]),T=>T*2e-6),3)),v.morphTargetsRelative=!0),w=new Tr(v,u[x]),r.add(w),w.bind(c,new qt),w.frustumCulled=!1,f.mor&&(w.updateMorphTargets(),d=w);w.castShadow=!["teeth","tongue","lash"].includes(x),w.receiveShadow=!0,h[x]=w}let m=e.bones.find(x=>x.name=="head").head,p=__(t.iris),_=[];for(let x of"lr"){let[f,v]=e["eye_"+x],w=new Qn(v,32,24),y=w.attributes.uv,T=w.attributes.position;for(let g=0;g<y.count;g++)y.setXY(g,.5+T.getX(g)/v*.5,.5+T.getY(g)/v*.5);let M=new Nt(w,p);M.position.set(f[0]-m[0],f[1]-m[1],f[2]-m[2]),l.head.add(M),_.push(M)}return{root:r,B:l,bones:a,meshes:h,eyes:_,body:d,j:e,H:o,look:t}}var Sf={dark:{shirt:1452365,accent:14282826,shorts:923174,shoe:3100559,shoeAccent:14282826,iris:["#7a5b38","#3d2a1a"],sheen:7177912},blond:{shirt:1452365,accent:14282826,shorts:923174,shoe:12174028,shoeAccent:1849192,iris:["#8fb0c4","#3f6480"],lash:5980200,hairSheen:13146714,sheen:7177912},coach:{shirt:15001320,accent:12727085,shorts:1776930,shoe:2237739,shoeAccent:12727085,iris:["#5b4630","#2d2015"],sheen:16777215}};Pl();ui();var P_="out vec2 vUv; void main(){ vUv=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(vUv*2.-1.,0.,1.); }",Il=class{constructor(t,e){this.r=t,this.q=e,this.cam=new qs(-1,1,1,-1,0,1);let n=new ve;n.setAttribute("position",new oe(new Float32Array(9),3)),this.mesh=new Nt(n),this.mesh.frustumCulled=!1,this.sc=new Si,this.sc.add(this.mesh);let s=(o,a)=>new Vs({glslVersion:to,vertexShader:"precision highp float;"+P_,fragmentShader:`precision highp float; precision highp int; in vec2 vUv; out vec4 o;
`+o,uniforms:a,depthTest:!1,depthWrite:!1}),r=o=>({value:o});this.lens=s(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uInv,uPrev; uniform vec2 uRes; uniform vec4 uDof; uniform float uNear,uFar,uMB; uniform float uSeed;
      float lz(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }
      float coc(float z){ return min(uDof.x*abs(1./z-1./uDof.y),uDof.z)*uRes.y/1080.; }
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ float d0=texture(tD,vUv).r; float z0=lz(d0); vec4 wp=uInv*vec4(vUv*2.-1.,d0*2.-1.,1.); wp/=wp.w; vec4 pp=uPrev*vec4(wp.xyz,1.); vec2 vel=pp.w>0.?(vUv-(pp.xy/pp.w*.5+.5))*uMB:vec2(0.); float vl=length(vel*uRes); float mx=.045*uRes.y; vel*=min(1.,mx/max(vl,1e-4)); vl=min(vl,mx);
        vec3 c0=min(texture(tC,vUv).rgb,vec3(40.)); float C0=coc(z0); float j=ign(gl_FragCoord.xy);
        vec3 a=c0; float w=1.;
        ${e.dof?`if(uDof.z>.1){ float R=uDof.z*uRes.y/1080.; float rad=.6; float ang=j*6.283; const int N=${e.dof}; for(int i=0;i<N;i++){ float f=sqrt((float(i)+.5)/float(N)); ang+=2.39996; vec2 of=vec2(cos(ang)*.80,sin(ang))*f*R; vec2 u=vUv+of/uRes; float zs=lz(texture(tD,u).r); float cs=coc(zs); if(zs>z0) cs=min(cs,C0*2.); float k=smoothstep(f*R-1.,f*R+1.,cs+.0); vec3 s=min(texture(tC,u).rgb,vec3(40.)); a+=s*k; w+=k; } }`:""}
        a/=w;
        if(vl>1.2){ vec3 m=a; float mw=1.; for(int i=0;i<${e.mb};i++){ vec2 u=vUv+vel*((float(i)+j)/${e.mb}.-.5); float zs=lz(texture(tD,u).r); float k=step(z0*.92,zs); m+=min(texture(tC,u).rgb,vec3(40.))*k; mw+=k; } a=mix(a,m/mw,smoothstep(1.2,4.,vl)); }
        o=vec4(any(isnan(a))?vec3(0.):a,1.); }`,{tC:r(null),tD:r(null),uInv:r(new qt),uPrev:r(new qt),uRes:r(new gt),uDof:r(new ce),uNear:r(.1),uFar:r(1),uMB:r(0),uSeed:r(0)}),this.down=s("uniform sampler2D t; uniform vec2 px; uniform float first; vec3 k(vec2 u){ vec3 c=texture(t,u).rgb; return c; } float kw(vec3 c){ return 1./(1.+max(c.r,max(c.g,c.b))); } void main(){ vec3 a=k(vUv+px*vec2(-1,-1)),b=k(vUv+px*vec2(1,-1)),c=k(vUv+px*vec2(-1,1)),d=k(vUv+px*vec2(1,1)),e=k(vUv); vec3 s; if(first>.5){ float wa=kw(a),wb=kw(b),wc=kw(c),wd=kw(d),we=kw(e)*2.; s=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we); s=max(s-.75,0.)*(1.); s=min(s,vec3(24.)); } else { vec3 f=k(vUv+px*vec2(-2,0))+k(vUv+px*vec2(2,0))+k(vUv+px*vec2(0,-2))+k(vUv+px*vec2(0,2)); s=(a+b+c+d)*.15+e*.16+f*.06; } o=vec4(s,1.); }",{t:r(null),px:r(new gt),first:r(0)}),this.up=s("uniform sampler2D t,b; uniform vec2 px; uniform float k; void main(){ vec3 s=texture(t,vUv).rgb*4.; for(int i=-1;i<2;i+=2){ s+=(texture(t,vUv+px*vec2(i,0)).rgb+texture(t,vUv+px*vec2(0,i)).rgb)*2.; s+=texture(t,vUv+px*vec2(i,i)).rgb+texture(t,vUv+px*vec2(i,-i)).rgb; } o=vec4(texture(b,vUv).rgb+s/16.*k,1.); }",{t:r(null),b:r(null),px:r(new gt),k:r(1)}),this.film=s(`uniform sampler2D t,tB,tS; uniform vec2 uRes; uniform float uT,uExp,uFade,uFlash,uBloom,uShock; uniform vec2 uShockP; uniform vec3 uTint;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float gn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      vec3 aces(vec3 v){ const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v=A*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; return clamp(B*(a/b),0.,1.); }
      void main(){ vec2 p=vUv*2.-1.; float as=uRes.x/uRes.y; float r2=dot(p*vec2(as/ max(as,1.),1.),p*vec2(as/max(as,1.),1.)); vec2 u=vUv;
        if(uShock>0.&&uShock<1.){ vec2 q=(vUv-uShockP)*vec2(as,1.); float d=length(q); float w=uShock*1.5; float s=exp(-pow((d-w)*9.,2.))*(1.-uShock)*.05; u-=normalize(q+1e-5)*s/vec2(as,1.); }
        float ca=.0011*r2+uFlash*.002; vec2 cd=p*ca; vec3 c=vec3(texture(t,u-cd).r,texture(t,u).g,texture(t,u+cd).b);
        vec3 b=texture(tB,u).rgb; c+=b*uBloom; float bl=dot(b,vec3(.33)); c+=vec3(1.,.36,.14)*max(bl-.6,0.)*.05; // halation
        c+=texture(tS,vUv).rgb*.05*vec3(.55,.75,1.);
        c*=uExp*uTint; c+=uFlash*vec3(1.,.97,.86)*2.5; c=aces(c*1.12);
        float l=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(.985,1.,1.02),vec3(1.04,1.,.93),smoothstep(.15,.75,l)); c=mix(c,c*vec3(.86,.99,1.12),(1.-smoothstep(0.,.36,l))*.55);
        c=mix(c,c*c*(3.-2.*c),.32); c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.10),0.); c*=1.-.30*smoothstep(.35,1.9,r2);
        c=pow(c,vec3(1./2.2)); float f=floor(uT*24.); vec2 gp=gl_FragCoord.xy*(1080./uRes.y)/1.4+vec2(h(vec2(f,2.3)),h(vec2(f,7.9)))*977.; float g=(gn(gp)+gn(gp*1.93+17.)*.6+gn(gp*3.7+51.)*.35-.975); l=clamp(dot(c,vec3(.33)),0.,1.); c+=g*.045*mix(.4,1.,4.*l*(1.-l));
        c*=uFade; o=vec4(c,1.); }`,{t:r(null),tB:r(null),tS:r(null),uRes:r(new gt),uT:r(0),uExp:r(1),uFade:r(1),uFlash:r(0),uBloom:r(.1),uShock:r(0),uShockP:r(new gt(.5,.5)),uTint:r(new z(1,1,1))}),this.streak=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-14;i<15;i++){ float k=exp(-abs(float(i))*.16); s+=max(texture(t,vUv+vec2(float(i)*px.x*2.2,0.)).rgb-1.2,0.)*k; w+=k; } o=vec4(s/w,1.); }",{t:r(null),px:r(new gt)}),this.prev=new qt,this.vp=new qt,this.cut=!0}size(t,e){for(let a of this.all||[])a.dispose();let n={type:Ke,depthBuffer:!1},s=new Hn(t,e);s.type=yn,this.rt=new Ue(t,e,{type:Ke,samples:this.q.msaa,depthTexture:s}),this.rl=new Ue(t,e,n),this.b=[],this.c=[];let r=t,o=e;for(let a=0;a<6;a++)r=Math.max(2,r>>1),o=Math.max(2,o>>1),this.b.push(new Ue(r,o,n)),this.c.push(new Ue(r,o,n));this.st=new Ue(Math.max(2,t>>3),Math.max(2,e>>3),n),this.all=[this.rt,this.rl,...this.b,...this.c,this.st],this.w=t,this.h=e,this.cut=!0}pass(t,e){this.mesh.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let s=this.r;s.setRenderTarget(this.rt),s.render(t,e),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.cut&&(this.prev.copy(this.vp),this.cut=!1);let r=this.lens.uniforms;r.tC.value=this.rt.texture,r.tD.value=this.rt.depthTexture,r.uInv.value.copy(this.vp).invert(),r.uPrev.value.copy(this.prev),r.uRes.value.set(this.w,this.h),r.uDof.value.set(...n.dof,0),r.uNear.value=e.near,r.uFar.value=e.far,r.uMB.value=n.mb,this.pass(this.lens,this.rl),this.prev.copy(this.vp);let o=this.rl;for(let l=0;l<6;l++)r=this.down.uniforms,r.t.value=o.texture,r.px.value.set(1/o.width,1/o.height),r.first.value=l?0:1,this.pass(this.down,this.b[l]),o=this.b[l];let a=this.b[5];for(let l=4;l>=0;l--)r=this.up.uniforms,r.t.value=a.texture,r.b.value=this.b[l].texture,r.px.value.set(1/a.width,1/a.height),r.k.value=.95,this.pass(this.up,this.c[l]),a=this.c[l];this.streak.uniforms.t.value=this.b[2].texture,this.streak.uniforms.px.value.set(1/this.st.width,1/this.st.height),this.pass(this.streak,this.st),r=this.film.uniforms,r.t.value=this.rl.texture,r.tB.value=a.texture,r.tS.value=this.st.texture,r.uRes.value.set(this.w,this.h),r.uT.value=n.t,r.uExp.value=n.exp,r.uFade.value=n.fade,r.uFlash.value=n.flash,r.uShock.value=n.shock,r.uShockP.value.set(...n.shockP),r.uTint.value.set(...n.tint),r.uBloom.value=n.bloom,this.pass(this.film,null)}};Pl();var Ll=class{constructor(){let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain();let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.release.value=.25;let n=t.createDynamicsCompressor();n.threshold.value=-5,n.knee.value=0,n.ratio.value=20,n.attack.value=.001,n.release.value=.12;let s=t.createGain();s.gain.value=.62,this.out.connect(e).connect(s).connect(n).connect(t.destination),this.out.gain.value=.85;let r=t.sampleRate;this.nb=t.createBuffer(1,r*4,r);let o=this.nb.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;let a=t.createBuffer(2,r*3.4,r);for(let c=0;c<2;c++){let u=a.getChannelData(c);for(let h=0;h<u.length;h++)u[h]=(Math.random()*2-1)*Math.pow(1-h/u.length,3.2)}this.rv=t.createConvolver(),this.rv.buffer=a;let l=t.createGain();l.gain.value=.5,this.rv.connect(l).connect(this.out)}start(t=0){this.stop();let e=this.c;e.resume(),this.t0=e.currentTime+.06-t,this.at=t,this.nodes=[],this.bus=e.createGain(),this.bus.connect(this.out),this.wet=e.createGain(),this.wet.connect(this.rv),this.score()}stop(){if(this.bus){let t=this.bus,e=this.wet;t.gain.setTargetAtTime(0,this.c.currentTime,.08),e.gain.setTargetAtTime(0,this.c.currentTime,.08),setTimeout(()=>{t.disconnect(),e.disconnect()},500);for(let n of this.nodes)try{n.stop(this.c.currentTime+.4)}catch{}this.bus=null}}mute(t){this.out.gain.setTargetAtTime(t?0:.85,this.c.currentTime,.05)}g(t,e,n=0){let s=this.c.createGain();s.gain.value=0;let r=this.t0,o=!0;for(let[a,l,c]of e){let u=Math.max(this.c.currentTime,r+t+a);o?(s.gain.setValueAtTime(l,u),o=!1):c?s.gain.exponentialRampToValueAtTime(Math.max(l,1e-4),u):s.gain.linearRampToValueAtTime(l,u)}if(s.connect(this.bus),n){let a=this.c.createGain();a.gain.value=n,s.connect(a).connect(this.wet)}return s}w(t){return Math.max(this.c.currentTime+.01,this.t0+t)}run(t,e,n){if(e+n<this.at)return;let s=Math.max(this.c.currentTime,this.t0+e);t.start(s),t.stop(this.t0+e+n),this.nodes.push(t)}osc(t,e,n,s,r,o,a,l){if(t+e<=this.at+.02||t<this.at-.05&&e<3)return;let c=this.c.createOscillator();c.type=n,c.frequency.setValueAtTime(s,Math.max(this.c.currentTime,this.t0+t)),r!=s&&c.frequency.exponentialRampToValueAtTime(r,this.w(t+e));let u=c;if(l){let h=this.c.createBiquadFilter();h.type=l[0],h.frequency.setValueAtTime(l[1],Math.max(this.c.currentTime,this.t0+t)),l[2]&&h.frequency.exponentialRampToValueAtTime(l[2],this.w(t+e)),h.Q.value=l[3]||.7,c.connect(h),u=h}u.connect(this.g(t,o,a)),this.run(c,t,e)}noise(t,e,n,s,r,o,a,l){if(t+e<=this.at+.02||t<this.at-.05&&e<3)return;let c=this.c.createBufferSource();c.buffer=this.nb,c.loop=!0;let u=this.c.createBiquadFilter();u.type=n,u.Q.value=o,u.frequency.setValueAtTime(s,Math.max(this.c.currentTime,this.t0+t)),r!=s&&u.frequency.exponentialRampToValueAtTime(r,this.w(t+e)),c.connect(u).connect(this.g(t,a,l)),this.run(c,t,e)}boom(t,e=1,n=70){this.osc(t,1.8,"sine",n*1.9,27,[[0,0],[.006,e],[.25,e*.6],[1.8,1e-4,1]],.3),this.noise(t,.5,"lowpass",900,90,.7,[[0,0],[.004,e*.6],[.5,1e-4,1]],.4)}pop(t,e=1){this.osc(t,.09,"triangle",520,170,[[0,0],[.001,e*.55],[.09,1e-4,1]],.5),this.noise(t,.05,"bandpass",1900,1200,1.2,[[0,0],[.001,e*.8],[.05,1e-4,1]],.6)}tick(t,e,n=1800){this.osc(t,.04,"square",n,n*.6,[[0,0],[.001,e*.16],[.04,1e-4,1]],.25,["bandpass",n*1.4,0,2])}crowd(t,e,n,s=900){this.noise(t,e,"bandpass",s,s*1.05,.55,n,.35),this.noise(t,e,"bandpass",s*2.3,s*2.2,.9,n.map(r=>[r[0],r[1]*.4]),.4)}score(){this.osc(0,K.open+1,"sawtooth",36.7,55,[[0,0],[1.5,.16],[K.count1,.34],[K.open+1,0]],.3,["lowpass",90,700]),this.osc(0,K.open+1,"sawtooth",36.9,55.4,[[0,0],[1.5,.16],[K.count1,.34],[K.open+1,0]],.3,["lowpass",90,700]);let t=.4,e=1;for(;t<K.count1-.1;)this.osc(t,.3,"sine",95,38,[[0,0],[.008,.75],[.3,1e-4,1]],.1),this.osc(t+.19*Math.min(1,e),.25,"sine",80,36,[[0,0],[.008,.45],[.25,1e-4,1]],.1),e=Math.max(.42,e*.925),t+=e;let n=sr(K.count0),s=-1;for(let h=K.count0;h<=K.count1+.02;h+=1/90){let d=sr(h);d!=n&&h-s>.055&&(this.tick(h,.5+.5*(h/K.count1),1500+900*(h-K.count0)/8),s=h,d<=5&&this.boom(h,.35,60)),n=d}this.noise(K.count1-3,3,"bandpass",300,5200,1.1,[[0,0],[2.95,.3],[3,0]],.5),this.boom(K.count1,1,60),this.osc(K.count1,2.2,"triangle",587,587,[[0,0],[.01,.16],[2.2,1e-4,1]],1),this.osc(K.count1,2.2,"triangle",880,880,[[0,0],[.01,.12],[2.2,1e-4,1]],1),this.boom(K.open,.8,48);for(let h of[212,347,523,811])this.osc(K.open,1.6,"triangle",h,h*.98,[[0,0],[.003,.11],[1.6,1e-4,1]],1);this.noise(K.open+.3,3.2,"lowpass",140,220,1,[[0,0],[.4,.85],[2.7,.7],[3.2,0]],.3),this.noise(K.open+.3,3.1,"bandpass",640,820,9,[[0,0],[.3,.09],[2.7,.07],[3.1,0]],.5),this.boom(K.open+3.25,.7,44),this.braam(K.open+.4,36.7,3.2,.34),this.crowd(K.open+.6,34,[[0,0],[2,.1],[4.6,.24],[5.8,.62],[8,.46],[12,.2],[25,.17],[28,.05],[33,.02],[34,.02]],760);for(let h=0;h<4;h++){let d=K.power+h*.33;this.boom(d,.55,52),this.noise(d,.12,"highpass",2600,3e3,.7,[[0,0],[.002,.3],[.12,1e-4,1]],.7)}let r=60/104,o=[[50,57,62,65],[46,53,62,65],[41,53,60,65],[48,55,60,64]],a=h=>440*Math.pow(2,(h-69)/12),l=K.power+1.32,c=0;for(let h=l;h<K.s6-.4;h+=r*4,c++){let d=o[c%4],m=c>4?1:.8;for(let p of d)for(let _ of[-6,5]){let x=a(p)*Math.pow(2,_/1200);this.osc(h,r*4+.3,"sawtooth",x,x,[[0,0],[.12,.058*m],[r*3.6,.046*m],[r*4+.3,0]],.5,["lowpass",900+c*110,1300+c*130])}this.osc(h,r*4,"sawtooth",a(d[0]-12),a(d[0]-12),[[0,0],[.03,.17],[r*3.8,.11],[r*4,0]],.1,["lowpass",320]);for(let p=0;p<8;p++){let _=d[[1,3,2,3,1,3,2,3][p]]+12,x=h+p*r/2;this.osc(x,.2,"sawtooth",a(_),a(_),[[0,0],[.004,.11],[.2,1e-4,1]],.5,["lowpass",2600,500,2])}for(let[p,_]of[[0,.8],[1.5,.45],[2,.65],[3,.45],[3.5,.5]])this.osc(h+p*r,.5,"sine",120,46,[[0,0],[.004,_*.55],[.5,1e-4,1]],.35);for(let p=0;p<4;p++)this.noise(h+(p+.5)*r,.06,"highpass",7e3,7e3,.7,[[0,0],[.002,.07],[.06,1e-4,1]],.2)}for(let h=14;h<K.hit-.2;h+=1/120){if(ir(h)!=ir(h+1/120))continue;let d=uo(h),m=uo(h+1/120);for(let p of pn)if(p.type!="smash"&&d<p.t&&m>=p.t&&this.pop(h,h<K.s2?.35:1),p.b){let _=pn.indexOf(p),x=pn[_-1].t+(p.t-pn[_-1].t)*p.b[0];d<x&&m>=x&&this.osc(h,.07,"sine",210,90,[[0,0],[.001,.4],[.07,1e-4,1]],.4)}}this.noise(K.s6+1.6,.9,"lowpass",2e3,120,1,[[0,0],[.3,.3],[.9,0]],.6);for(let[h,d]of[[40.6,.5],[41.5,.55],[42.35,.65],[43.1,.75],[43.7,.85],[44.15,.95]])this.osc(h,.5,"sine",90,34,[[0,0],[.01,d],[.5,1e-4,1]],.2),this.osc(h+.2,.4,"sine",74,32,[[0,0],[.01,d*.6],[.4,1e-4,1]],.2);this.osc(41,K.hit-41,"sine",1174,1244,[[0,0],[2,.022],[3.5,.06],[K.hit-41,0]],.8),this.noise(42.6,K.hit-42.6,"bandpass",250,7e3,1.3,[[0,0],[1.95,.34],[K.hit-42.6,0]],.4),this.boom(K.hit,1.5,85),this.noise(K.hit,.16,"highpass",1400,2200,.7,[[0,0],[.001,1.1],[.16,1e-4,1]],1),this.osc(K.hit,.14,"square",900,120,[[0,0],[.001,.5],[.14,1e-4,1]],.8,["lowpass",3e3]),this.braam(K.hit+.02,36.7,2.6,.3),this.boom(K.floor,1.3,62),this.crowd(K.hit+.05,6,[[0,0],[.35,.85],[1.6,.8],[3.2,.22],[6,0]],980),this.noise(K.floor,4.6,"bandpass",420,2600,.9,[[0,0],[.25,.42],[2.2,.2],[4.6,0]],.3),this.noise(K.out,15,"bandpass",380,460,.8,[[0,0],[2,.07],[12,.05],[15,0]],.2),this.boom(K.apex,.9,66),this.noise(K.apex,2.2,"highpass",3200,5200,.7,[[0,0],[.01,.24],[2.2,1e-4,1]],1),[[41,53,57,60,65],[48,55,60,64,67],[46,53,58,62,65],[41,53,60,65,69]].forEach((h,d)=>{let m=K.apex+.1+d*2.9,p=d==3?7:3.5;for(let _ of h)for(let x of[-5,6]){let f=a(_)*Math.pow(2,x/1200);this.osc(m,p,"sawtooth",f,f,[[0,0],[.6,.032],[p-1.4,.026],[p,0]],.9,["lowpass",700,1500])}}),[[.4,77],[.9,81],[1.4,84],[1.9,89],[3.2,79],[3.7,84],[4.2,88],[4.7,91],[6.1,82],[6.6,86],[7.1,89],[7.6,94],[9,81],[9.5,84],[10,89],[10.5,93],[11.5,96]].forEach(([h,d])=>{this.osc(K.apex+h,2.2,"sine",a(d),a(d),[[0,0],[.004,.1],[2.2,1e-4,1]],1),this.osc(K.apex+h,.7,"sine",a(d)*3.01,a(d)*3.01,[[0,0],[.002,.025],[.7,1e-4,1]],1)})}braam(t,e,n,s){for(let r of[1,1.004,1.5,2,2.996])this.osc(t,n,"sawtooth",e*r*1.02,e*r,[[0,0],[.05,s/r**.5],[n*.4,s*.7/r**.5],[n,1e-4,1]],.5,["lowpass",1500,160,1.5])}};function If(i,t,e){let n=t.getContext("2d"),s,r,o,a,l=0,c=[],u=[],h=[],d=0,m=0,p=0,_=0,x=0,f="",v=0,w=!0,y={x:-999,y:0},T=matchMedia("(prefers-reduced-motion:reduce)").matches,M=5,g=()=>(M=M*16807%2147483647)/2147483647,b=Math.random;function I(){o=Math.min(2,devicePixelRatio||1),s=innerWidth,r=innerHeight,t.width=i.width=s*o,t.height=i.height=r*o,a=Math.max(.52,Math.min(1.15,s/1150)),A(),c=Array.from({length:Math.round(s*r/5200)},()=>({x:b()*s,y:b()*r,r:.8+b()*2.6,v:18+b()*38,p:b()*7}))}function A(){let U=i.getContext("2d");U.setTransform(o,0,0,o,0,0),M=5;let at=U.createLinearGradient(0,0,0,r);at.addColorStop(0,"#16224a"),at.addColorStop(.45,"#3a3f78"),at.addColorStop(.72,"#8d6a93"),at.addColorStop(.86,"#e59a86"),U.fillStyle=at,U.fillRect(0,0,s,r);for(let H=0;H<130;H++)U.fillStyle=`rgba(255,245,220,${.25+g()*.7})`,U.beginPath(),U.arc(g()*s,g()*r*.5,.5+g()*1.3,0,7),U.fill();let mt=s*.82,ct=r*.19,St=Math.min(s,r)*.1;at=U.createRadialGradient(mt,ct,St*.8,mt,ct,St*3.4),at.addColorStop(0,"rgba(255,238,200,.42)"),at.addColorStop(1,"rgba(255,238,200,0)"),U.fillStyle=at,U.fillRect(0,0,s,r),U.fillStyle="#fff0cf",U.beginPath(),U.arc(mt,ct,St,0,7),U.fill(),U.fillStyle="rgba(214,180,140,.35)";for(let[H,ht,lt]of[[-.35,-.2,.2],[.25,.3,.26],[.3,-.4,.12],[-.2,.45,.13]])U.beginPath(),U.arc(mt+H*St,ct+ht*St,lt*St,0,7),U.fill();let zt=(H,ht,lt,vt,pt,Gt)=>{let Pt=$t=>H+Math.sin($t/s*lt+vt)*ht+Math.sin($t/s*lt*2.3+vt*2)*ht*.35;U.beginPath(),U.moveTo(0,r);for(let $t=0;$t<=s+6;$t+=6)U.lineTo($t,Pt($t));U.lineTo(s,r);let Qt=U.createLinearGradient(0,H-ht,0,r);return Qt.addColorStop(0,pt),Qt.addColorStop(1,Gt),U.fillStyle=Qt,U.fill(),Pt},Tt=(H,ht,lt,vt)=>{U.fillStyle=vt;for(let pt=0;pt<4;pt++){let Gt=lt*(.3-pt*.055),Pt=ht-lt*(.12+pt*.2);U.beginPath(),U.moveTo(H-Gt,Pt),U.lineTo(H+Gt,Pt),U.lineTo(H,Pt-lt*.34),U.fill(),U.fillStyle="rgba(240,244,255,.75)",U.beginPath(),U.moveTo(H-Gt*.42,Pt-lt*.185),U.lineTo(H,Pt-lt*.34),U.lineTo(H+Gt*.3,Pt-lt*.2),U.quadraticCurveTo(H,Pt-lt*.15,H-Gt*.42,Pt-lt*.185),U.fill(),U.fillStyle=vt}},It=zt(r*.8,r*.035,7,1,"#a99ac6","#7d79ae");for(let H=0;H<s/34;H++){let ht=g()*s;Tt(ht,It(ht)+3,20+g()*26,"#5c5f96")}It=zt(r*.875,r*.03,5,3.4,"#dcd9f0","#a9abd6");let Xt=Math.max(4,s/190);for(let H=0;H<Xt;H++){let ht=(H+.25+g()*.5)/Xt*s,lt=It(ht)+5,vt=38+g()*20,pt=26+g()*12,Gt=["#8c4a4f","#4f5d92","#a0694a","#5d7a73"][H%4];U.fillStyle=Gt,U.fillRect(ht-vt/2,lt-pt,vt,pt),U.fillStyle="#f3f3ff",U.beginPath(),U.moveTo(ht-vt*.62,lt-pt+3),U.lineTo(ht,lt-pt-vt*.46),U.lineTo(ht+vt*.62,lt-pt+3),U.quadraticCurveTo(ht,lt-pt-2,ht-vt*.62,lt-pt+3),U.fill(),U.shadowColor="#ffc65c",U.shadowBlur=14*o,U.fillStyle="#ffd98a",U.fillRect(ht-vt*.3,lt-pt*.68,vt*.2,pt*.32),U.fillRect(ht+vt*.1,lt-pt*.68,vt*.2,pt*.32),U.shadowBlur=0}for(let H=0;H<s/60;H++){let ht=g()*s;Tt(ht,It(ht)+12,34+g()*40,"#2f5a5a")}zt(r*.95,r*.022,6,0,"#ffffff","#cfd4f2")}let D=(U,at,...mt)=>{n.strokeStyle=U,n.lineWidth=at,n.lineCap=n.lineJoin="round",n.beginPath(),mt.forEach((ct,St)=>St?n.lineTo(ct[0],ct[1]):n.moveTo(ct[0],ct[1])),n.stroke()},F=(U,at,mt,ct,St,zt=0)=>{n.fillStyle=U,n.beginPath(),n.ellipse(at,mt,ct,St,zt,0,7),n.fill()},N=(U,at)=>{n.fillStyle=U,n.beginPath(),at(),n.fill()};function G(U,at,mt,ct){n.save(),n.translate(U,at);let St=Math.sin(mt)*3;n.translate(0,St);for(let[zt,Tt,It]of[[-24,0,1],[-16,2.4,0],[20,1.1,1],[27,3.4,0]]){let Xt=Math.sin(mt+Tt)*.75,H=zt+Math.sin(Xt)*17,ht=10+Math.cos(Xt)*17,lt=Xt-.5-Math.cos(mt+Tt)*.5;D(It?"#6d4024":"#8f5a35",6,[zt,8],[H,ht],[H+Math.sin(lt)*15,ht+Math.cos(lt)*15]),F("#2d1b12",H+Math.sin(lt)*16,ht+Math.cos(lt)*16,3.6,3)}F("#9a623b",0,0,36,18),F("#b57b50",2,7,24,9),F("#f3e4d0",-36,-6,7,6),N("#9a623b",()=>{n.moveTo(18,-10),n.lineTo(38,-42),n.lineTo(54,-34),n.lineTo(36,6)}),F("#9a623b",50,-44,17,12,.25),F("#c79468",62,-38,9,7.5,.2),n.shadowColor="#ff3b30",n.shadowBlur=18*o,F("#ff4536",71,-41,5.6,5.4),n.shadowBlur=0,F("#fff",52,-48,5,ct?6.5:5),F("#1b1210",53.5,-48,2.4,2.6),F("#8f5a35",36,-52,9,4,-.6);for(let zt of[0,7])D("#e3c79b",3.4,[44+zt,-54],[38+zt,-74],[44+zt,-86]),D("#e3c79b",3,[39+zt,-70],[28+zt,-80]);D("#c8332f",6,[22,-14],[40,-4]),F("#ffd25e",33,-5,4.5,4.5),ct&&D("#5a2c1c",2.5,[58,-31],[64,-33]),n.restore()}function J(U,at,mt){n.save(),n.translate(U,at),n.rotate(mt.r||0);let ct=Math.sin(m*7)*.35;if(mt.legs)for(let Tt of[-1,1]){let It=Math.sin(m*14+(Tt>0?3:0))*.7+(mt.lean||0);D("#b3262c",11,[Tt*7,18],[Tt*7+Math.sin(It)*15,18+Math.cos(It)*15]),F("#22201f",Tt*7+Math.sin(It)*20,18+Math.cos(It)*20,8,6)}F("#cf2f34",0,0,25,27),F("#fff",0,22,21,5),n.fillStyle="#26211f",n.fillRect(-24,5,48,7),n.fillStyle="#ffce54",n.fillRect(-6,3.5,12,10),n.fillStyle="#26211f",n.fillRect(-3,6,6,5);let St=(Tt,It)=>{let Xt=Tt*20+Math.cos(It)*24,H=-8+Math.sin(It)*24;D("#cf2f34",12,[Tt*18,-8],[Xt,H]),F("#fff",Xt,H,6.5,6.5),F("#3a7d4f",Xt+Math.cos(It)*7,H+Math.sin(It)*7,6.5,6.5)};if(St(1,mt.a1??-.2),St(-1,mt.a2??-2.4+ct),F("#f4c7a4",0,-30,15,15),N("#fff",()=>{n.moveTo(-16,-32),n.quadraticCurveTo(-20,-2,0,0),n.quadraticCurveTo(20,-2,16,-32),n.quadraticCurveTo(8,-22,0,-25),n.quadraticCurveTo(-8,-22,-16,-32)}),F("#e98d78",0,-27,4.6,4),F("#7b2020",0,-16,mt.shout?5:3.4,mt.shout?6:2),x>0)for(let Tt of[-6,6])D("#2b1c18",2,[Tt-3,-37],[Tt+3,-31]),D("#2b1c18",2,[Tt+3,-37],[Tt-3,-31]);else F("#2b1c18",-6,-34,2.1,2.6),F("#2b1c18",6,-34,2.1,2.6);let zt=Math.sin(m*9)*4;N("#cf2f34",()=>{n.moveTo(-16,-40),n.quadraticCurveTo(-8,-66,-20,-62+zt),n.quadraticCurveTo(-34,-60+zt,-40,-48+zt),n.quadraticCurveTo(-24,-76+zt,2,-66),n.quadraticCurveTo(16,-58,16,-40)}),n.fillStyle="#fff",n.beginPath(),n.roundRect(-19,-45,38,9,5),n.fill(),F("#fff",-41,-46+zt,6,6),n.restore()}function nt(U,at){n.save(),n.translate(U,at),D("#ffcf5a",5,[-52,30],[44,30],[60,24],[64,12]),D("#ffcf5a",4,[-30,14],[-30,30]),D("#ffcf5a",4,[24,14],[24,30]),F("#7a5a35",-44,-20,23,26,-.15),F("#3f8f5c",-58,-34,9,9),N("#e8b23c",()=>n.rect(-44,-52,16,16)),N("#4a77c9",()=>n.rect(-30,-44,14,14)),N("#a5242c",()=>{n.moveTo(-64,-26),n.quadraticCurveTo(-70,18,-40,20),n.lineTo(34,20),n.quadraticCurveTo(54,18,56,-8),n.quadraticCurveTo(40,2,26,-4),n.lineTo(-30,-4),n.quadraticCurveTo(-48,-6,-50,-30),n.quadraticCurveTo(-58,-36,-64,-26)}),D("#ffcf5a",3,[-58,-20],[-46,4],[28,4],[50,0]),n.restore()}let Y=U=>{n.save(),n.translate(U.x,U.y),n.rotate(Math.sin(m*2+U.p)*.25),n.scale(a*.8,a*.8),D("rgba(255,255,255,.8)",1.4,[-22,-34],[0,-4],[22,-34]),N(U.c2,()=>{n.moveTo(-25,-33),n.quadraticCurveTo(0,-72,25,-33),n.quadraticCurveTo(12,-40,0,-33),n.quadraticCurveTo(-12,-40,-25,-33)}),n.fillStyle=U.c,n.fillRect(-11,-5,22,19),n.fillStyle="#fff6d8",n.fillRect(-2.5,-5,5,19),n.restore()},st=(U,at)=>u.push({x:U,y:at,v:20,p:b()*7,c:["#d8433f","#3f8f5c","#4a77c9","#e8a93c"][b()*4|0],c2:["#ffd98a","#f3f3ff","#ffb0a0"][b()*3|0]}),j=[{d:10,f:U=>[rt(-.2,1.2,U)*s,r*(.3+Math.sin(U*9)*.05),Math.cos(U*9)*.12,1],gifts:1},{d:10,f:U=>{let at=U<.38?U/.38*.5:U>.68?.5+(U-.68)/.32*.5:.5,mt=Math.max(0,Math.min(1,(U-.38)/.3)),ct=mt*Math.PI*2,St=r*.15;return[rt(1.2,-.2,at)*s-Math.sin(ct)*St*1.3,r*.42-(1-Math.cos(ct))*St,-ct,-1]},say:[.5,"Mir ist schlecht!"]},{d:11,rope:1,f:U=>[rt(-.2,1.35,U)*s,r*(.22+Math.sin(U*12)*.035),Math.cos(U*12)*.1,1],say:[.45,"Anhalten! ANHALTEN!"]},{d:9,f:U=>[rt(1.2,-.25,U)*s,r*(.5+Math.sin(U*15)*.02),0,-1],say:[.5,"Platz da!"],gifts:1},{d:12,run:1,f:U=>[rt(-.15,1.5,U)*s,r*.7+Math.abs(Math.sin(U*38))*-14,0,1],say:[.38,"Rudolf! Bei Fu\xDF!"]}],rt=(U,at,mt)=>U+(at-U)*mt;function xt(U,at,mt){n.font=`700 ${Math.max(15,19*a)}px Sofia, sans-serif`;let ct=n.measureText(mt).width+26,St=34;U=Math.max(ct/2+8,Math.min(s-ct/2-8,U)),at=Math.max(St+8,at),n.fillStyle="#fff",n.beginPath(),n.roundRect(U-ct/2,at-St,ct,St,14),n.fill(),n.beginPath(),n.moveTo(U-8,at-1),n.lineTo(U+8,at-1),n.lineTo(U,at+11),n.fill(),n.fillStyle="#1c2348",n.textAlign="center",n.textBaseline="middle",n.fillText(mt,U,at-St/2+1)}let wt=null;function kt(U){m+=U,x-=U,v-=U,n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,s,r);let at=j[p];if(_+=U/at.d*(x>0?.35:1),_>=1){_=0,p=(p+1)%j.length;return}let[mt,ct,St,zt]=at.f(_);at.say&&_>at.say[0]&&_<at.say[0]+.03&&v<0&&(f=at.say[1],v=2.2),at.gifts&&b()<U*.75&&mt>0&&mt<s&&st(mt-zt*40*a,ct+10);for(let H of u)H.v=Math.min(62,H.v+U*40),H.y+=H.v*U,H.x+=Math.sin(m*1.6+H.p)*16*U,Y(H);u=u.filter(H=>H.y<r+40),b()<U*30&&h.push({x:mt-zt*70*a,y:ct+18*a,l:1,c:b()<.5?"#ffe08a":"#ffffff",vx:-zt*20,vy:10+b()*22,r:1+b()*2.4});for(let H of h)H.l-=U*.8,H.x+=H.vx*U,H.y+=H.vy*U,n.globalAlpha=Math.max(0,H.l),F(H.c,H.x,H.y,H.r,H.r);n.globalAlpha=1,h=h.filter(H=>H.l>0);let Tt=x>0?Math.sin(m*16)*.3:0,It=mt,Xt=ct;if(at.run)n.save(),n.translate(mt+170*a,ct),n.scale(a,a),G(0,0,m*19,0),n.restore(),It=mt-90*a-Math.sin(m)*12,n.save(),n.translate(It,ct+6),n.scale(a,a),J(0,0,{legs:1,a1:-.5+Math.sin(m*9)*.3,a2:-2.6,r:.16+Tt,shout:1}),n.restore();else{if(n.save(),n.translate(mt,ct),n.scale(a*zt,a),n.rotate(St*zt*(zt<0?-1:1)*(zt<0,1)+Tt),D("#5d2f1f",2.4,[28,-8],[92,2],[128,-8]),at.rope||J(0,-22,{a1:.1+Math.sin(m*6)*.2}),nt(0,0),G(140,4,m*15,p==3),at.rope){let H=Math.sin(m*3)*16;D("#e3c79b",2.6,[-56,14],[-110,26+H*.4],[-150,40+H]),J(-176,46+H,{r:1.05+Math.sin(m*4)*.16,a1:-1.2,a2:-1.9,legs:1,lean:.3,shout:1})}n.restore(),at.rope&&(It=mt-176*a,Xt=ct+50*a)}y={x:It,y:Xt},v>0&&It>0&&It<s&&xt(It,Xt-78*a,f),e(It,Xt,60*a,zt),n.fillStyle="rgba(255,255,255,.88)";for(let H of c)H.y+=H.v*U,H.x+=Math.sin(m*.8+H.p)*10*U,H.y>r&&(H.y=-5,H.x=b()*s),n.beginPath(),n.arc(H.x,H.y,H.r,0,7),n.fill()}t.addEventListener("pointerdown",U=>{if(Math.hypot(U.clientX-y.x,U.clientY-y.y)<110*a){x=1.3,v=1.8,f=["Ho, ho, autsch!","He! Ich fliege hier!","Das gibt Kohle!","Finger weg vom Bart!"][b()*4|0];for(let at=0;at<5;at++)st(y.x+(b()-.5)*90,y.y+b()*20)}});let et=U=>{if(!w)return;l=requestAnimationFrame(et);let at=Math.min(.05,(U-d)/1e3||0);d=U,kt(at)};return I(),addEventListener("resize",I),T?(_=.42,kt(0)):l=requestAnimationFrame(et),{stop(){w=!1,cancelAnimationFrame(l),removeEventListener("resize",I)},seek(U,at){cancelAnimationFrame(l),w=!1,p=U,_=at,v=-1;for(let mt=0;mt<40;mt++){let ct=_;kt(.03),_=ct}kt(.001)}}}var rr=!!window.PREVIEW||new URLSearchParams(location.search).has("vorschau"),de=i=>document.querySelector(i),zi=new URLSearchParams(location.search),Uh=zi.has("m")?zi.get("m")=="1":matchMedia("(pointer:coarse)").matches,or=Uh?{crowd:.55,hiRows:3,phones:420,shadows:2,sm:1024,dust:350,snow:1400,city:900,date:9e3,dof:14,mb:6,msaa:2,mp:1e6}:{crowd:1,hiRows:7,phones:900,shadows:4,sm:2048,dust:800,snow:3200,city:1800,date:2e4,dof:30,mb:10,msaa:4,mp:23e5};zi.has("lite")&&Object.assign(or,{msaa:0,shadows:2,sm:1024});var Sn,Xn,go,mn,fe,Wn,mi,fs="",Fh=0,xo=!1,fo=!1,Ah=1,po=0,Ff=1,Lf="",I_=null,Rh=0,Ch=0,Eh=0,wh=0,Of=0,Ph={get:()=>{try{return localStorage.getItem("arne-stage")}catch{return null}},set:i=>{try{localStorage.setItem("arne-stage",i)}catch{}}},Dl=i=>i.trim().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g,"");function Bf(i,t){if(i==Lf)return;Lf=i;let{x:e,t:n,c:s}=go.led;e.fillStyle="#010203",e.fillRect(0,0,s.width,s.height),e.textAlign="center",e.textBaseline="alphabetic",t(e,s.width,s.height),n.needsUpdate=!0}var Ih=(i,t,e,n,s,r=800)=>{i.fillStyle=s,i.font=`${r} ${n}px SofiaXC, sans-serif`,i.fillText(t,768,e)};function Df(i,t,e,n,s,r=900){i.fillStyle=s,i.font=`${r} ${n}px SofiaXC, sans-serif`;let o=i.measureText("0").width*1.03,a=[...t].map(c=>/\d/.test(c)?o:i.measureText(c).width*1.15),l=768-a.reduce((c,u)=>c+u,0)/2;[...t].forEach((c,u)=>{i.fillText(c,l+a[u]/2,e),l+=a[u]})}var Oh=!1,mo=null,Nf="";function Bh(){let i=new Date(di.target)-Date.now();if(i<=0||Oh){for(let r of"dhms")de("#n"+r).textContent="00";[["d","Tage"],["h","Stunden"],["m","Minuten"],["s","Sekunden"]].forEach(([r,o])=>{de("#l"+r).textContent=o}),de("#clock").classList.add("done"),ps("pw");return}let t=Math.ceil(i/1e3),e=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60],n=r=>String(r).padStart(2,"0"),s=e.join();s!=Nf&&(Nf=s,[..."dhms"].forEach((r,o)=>{de("#n"+r).textContent=n(e[o]),de("#l"+r).textContent=[["Tag","Tage"],["Stunde","Stunden"],["Minute","Minuten"],["Sekunde","Sekunden"]][o][e[o]==1?0:1]}),(e[3]==0||!de("#live").textContent)&&(de("#live").textContent=`Noch ${e[0]} Tage, ${e[1]} Stunden und ${e[2]} Minuten.`))}var zf=[...document.querySelectorAll("#clock>div")].map(i=>({e:i,a:0,v:0,y:0,w:0}));function L_(i,t,e,n){for(let s of zf){let r=s.b||=s.e.getBoundingClientRect();Math.abs(i-(r.left+r.right)/2)<r.width/2&&t>r.top-e&&t<r.bottom+e?(s.hit||(s.v+=n*7,s.w-=260),s.hit=1):s.hit=0,s.v+=(-s.a*90-s.v*5)/60,s.a+=s.v/60,s.w+=(-s.y*90-s.w*6)/60,s.y+=s.w/60,s.e.style.transform=`translateY(${s.y.toFixed(2)}px) rotate(${(s.a*9).toFixed(2)}deg)`}}addEventListener("resize",()=>zf.forEach(i=>{i.b=null}));function Hf(i){let t=sr(i),e=Math.min(1,Math.max(0,(i-K.count0)/(K.count1-K.count0))),n=t==1,s=n?"#e6ff4d":`rgb(${255-40*e},${243+8*e},${223-130*e})`,r=t.toLocaleString("de-DE");Bf("r"+t+(n&&i>K.count1+.15),o=>{n?(Df(o,"PLATZ 1",372,380,s),Ih(o,"Da wollen wir hin",476,78,"#fff3df",700)):(Ih(o,"Unser Platz im Deutschland-Ranking",104,82,"#ffb765",700),Df(o,r,440,400,s))})}function ps(i){fs=i;for(let t of document.querySelectorAll(".sheet"))t.classList.toggle("on",t.id==i);Ff={riddle:5,load:5}[i]??1,document.body.classList.toggle("outside",i=="wait"||i=="pw"),i=="riddle"&&mo&&(mo.stop(),mo=null),i=="riddle"&&Bf("riddle",t=>{Ih(t,"WER WAR ES?",345,290,"#fff3df",900)}),(i=="pw"||i=="riddle")&&(i=="riddle"&&zh(),Uh||setTimeout(()=>de("#"+i+" input").focus({preventScroll:!0}),900))}var Lh=(i,t)=>{let e=[...Array(t.length+1).keys()];for(let n=1;n<=i.length;n++){let s=[n];for(let r=1;r<=t.length;r++)s[r]=Math.min(e[r]+1,s[r-1]+1,e[r-1]+(i[n-1]!=t[r-1]));e=s}return e[t.length]},Nl=i=>i.startsWith(Dl(di.password))||Lh(i,Dl(di.password))<=1||"Das ist nicht das Passwort. Versuch es noch einmal.",Ul=i=>{let[t,e]=di.solution.map(Dl);return Lh(i,t+e)<=2||Lh(i,e+t)<=2?!0:i==t||i==e?"Fast! Es fehlt noch die andere H\xE4lfte des Namens.":"Falsche Anklage. Schau dir die Hinweise noch einmal an."};function Fl(i,t,e){let n=de(i+" form"),s=n.querySelector("input"),r=de(i+" .msg");n.addEventListener("submit",o=>{o.preventDefault();let a=Dl(s.value),l=a?t(a):"Hier fehlt noch deine Antwort.";l===!0?(r.textContent="",s.blur(),e()):(r.textContent=l,n.classList.remove("no"),n.offsetWidth,n.classList.add("no"),s.select())}),s.addEventListener("input",()=>r.textContent="")}function zh(){return I_||=(async()=>{let i=["dark","blond","coach"],[t,...e]=await Promise.all([fetch("assets/crowd.json").then(a=>a.json()),...i.map(a=>vf("assets/",a))]);await new Promise(a=>setTimeout(a,30)),mn=mf(Xn,t,or),mn.inside.visible=mn.outside.visible=!1;let n={};for(let a=0;a<3;a++)n[i[a]]=Mf(e[a],Sf[i[a]]),await new Promise(l=>setTimeout(l,10));fe.adopt(mn,n);let s=new os(Uh?128:256,{type:Ke}),r=new Di(.3,2e3,s);r.position.set(0,2.6,0),Xn.add(r),mn.inside.visible=mn.sky.visible=!0,mn.power(1),go.root.visible=!1;for(let a of Object.values(fe.actors))a.ch.root.visible=!1;mn.beams.forEach(a=>a.visible=!1),mn.glass.visible=!1,mn.snow.visible=mn.dust.visible=!1,r.update(Sn,Xn);let o=new as(Sn);if(Xn.environment=o.fromCubemap(s.texture).texture,mn.beams.forEach(a=>a.visible=!0),mn.dust.visible=mn.snow.visible=!0,s.dispose(),Xn.remove(r),go.root.visible=!0,!zi.has("nowarm"))for(let a of[12.5,16,18.2,21,25,29,33,36,42,K.hit+.1,K.floor+.1,47,49,K.apex+.3,K.apex+5]){if(xo)break;fe.update(a,1/24),Hi(!0),fs!="film"&&(fe.gate(performance.now()/1e3,po,.5),Hi()),await new Promise(l=>setTimeout(l,0))}return!0})().catch(i=>{throw console.error(i),Gf(),i})}function Hi(i){if(fe.setPx(Of),i){Sn.setRenderTarget(D_||=new Ue(64,36,{type:Ke,samples:or.msaa})),Sn.render(Xn,fe.cam);return}Wn.render(Xn,fe.cam,fe.S)}var D_;function Dh(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,2),n=Math.min(1,Math.sqrt(or.mp/(i*t*e*e)))*Ah;Sn.setPixelRatio(1);let s=Math.max(2,Math.round(i*e*n)),r=Math.max(2,Math.round(t*e*n));Sn.setSize(s,r,!1),fe.cam.aspect=s/r,fe.cam.updateProjectionMatrix(),Wn.size(s,r),Of=r,document.documentElement.style.setProperty("--lb",Math.max(0,(t-i/2.39)/2)+"px")}async function Th(i=0){ps("load");try{mi||=new Ll,mi.c.resume()}catch{}try{await zh()}catch{return}Ph.set("film"),ps("film"),document.body.classList.add("film"),de(".tools").classList.add("on"),xo=!0,Fh=performance.now()/1e3-i,Rh=i,Wn.cut=!0,mi&&(mi.start(i),mi.mute(fo)),de("#live").textContent="Der Film l\xE4uft: Unser Ranking z\xE4hlt von 10.534 auf Platz 1 herunter, das Tor \xF6ffnet sich zur Padel-Arena."}function kf(){document.body.classList.remove("film"),de(".tools").classList.remove("on");for(let i of document.querySelectorAll(".sheet"))i.classList.toggle("on",i.id=="end");fs="end",de("#live").textContent="7. Januar oder wann immer du kannst: Padel-Training f\xFCr uns zwei. Frohe Weihnachten, Arne!"}function Gf(){xo=!1,document.body.style.background="#0b1020";for(let i of document.querySelectorAll(".sheet"))i.classList.toggle("on",i.id=="end");de(".tools").classList.remove("on"),de("#again").hidden=!0}var Uf=-1;function Vf(){requestAnimationFrame(Vf);let i=performance.now()/1e3,t=Math.min(.2,i-Ch);if(Ch=i,!document.hidden&&(fs=="wait"&&Bh(),!(fs=="wait"||fs=="pw")))if(xo){let e=i-Fh,n=Rh;Rh=e;let s=Nh(e);if(s!=Uf&&(Uf=s,Wn.cut=!0),e<K.open+1&&Hf(e),fe.update(e,Math.max(1/240,e-n)),Hi(),fs=="film"&&e>K.apex+5.4&&kf(),e>.5&&(wh++,Eh+=t,wh==45)){let r=Eh/45;r>1/33&&Ah>.5&&(Ah*=r>1/20?.72:.85,Dh()),wh=0,Eh=0}}else po+=(Ff-po)*Math.min(1,t*1.2),fe.gate(i,po,.8),Hi()}var Nh=i=>[23.4,27.6,31.2,34.8,37.8,K.chase,K.out].filter(t=>i>=t).length;async function N_(){document.body.classList.add("outside"),mo=If(de("#sky"),de("#fly"),L_),Bh(),de("#wait").classList.add("on"),rr&&(de("#pre").hidden=!1,de("#pre").onclick=()=>{Oh=!0},window.PREVIEW&&(de("#dl").hidden=!0)),await new Promise(e=>setTimeout(e,60)),de("#dl").href=di.pdf,de("#dl").download=di.pdfName;try{Sn=new Sl({canvas:de("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:zi.has("dbg")})}catch{U_();return}Sn.toneMapping=Rn,Sn.outputColorSpace=Ki,Sn.shadowMap.enabled=!0,Sn.shadowMap.type=es,await Promise.all([document.fonts.load("900 100px SofiaXC"),document.fonts.load("500 18px Sofia")]).catch(()=>{}),Xn=new Si;{let e=new Si;e.background=new Ut(.02,.02,.025);for(let n=0;n<6;n++)for(let s of[-1,1]){let r=new Nt(new De(.4,1.6),new An({color:new Ut(7,4.2,2),side:2}));r.position.set(s*2.4,2,-8+n*3.2),r.lookAt(0,0,r.position.z),e.add(r)}Xn.environment=new as(Sn).fromScene(e,.03).texture}go=gf(Xn),fe=new ho(Xn,go,or),Wn=new Il(Sn,or),Dh(),addEventListener("resize",Dh),rr&&(de("#i1").placeholder="Vorschau: Danke",de("#i2").placeholder="Marvin Eckert"),Fl("#pw",e=>rr&&Nl(e)!==!0&&Ul(e)===!0?"Das ist das L\xF6sungswort f\xFCr das Tor. Hier kommt \u201EDanke\u201C rein.":Nl(e),()=>{Ph.set("riddle"),ps("riddle")}),Fl("#riddle",Ul,()=>Th()),de("#again").onclick=()=>Th(),de("#skip").onclick=()=>{Fh=performance.now()/1e3-K.apex,Wn.cut=!0,mi&&mi.start(K.apex)},de("#snd").onclick=()=>{fo=!fo,mi&&mi.mute(fo),de("#snd").textContent=fo?"Ton an":"Ton aus"};let i=Date.now()>=new Date(di.target)||0,t=Ph.get();if(ps(i&&t&&!rr?"riddle":"wait"),zi.has("dbg")){window.K=K,window.ui=ps,window.gateShot=(e,n)=>{ps(e),po=n,fe.gate(5,n,.7),Hi()},window.at=async e=>{await zh(),xo=!0,e<13&&Hf(e),fe.update(Math.max(0,e-1/24),1/24),fe.cam.updateMatrixWorld();let n=new qt().multiplyMatrices(fe.cam.projectionMatrix,fe.cam.matrixWorld.clone().invert()),s=Nh(e-1/24);fe.update(e,1/24),s==Nh(e)?(Wn.cut=!1,Wn.prev.copy(n)):Wn.cut=!0,Hi()},window.endUI=kf,window.sm=async(e,n)=>{await window.at(43);let s=fe.actors.blond,r=(await Promise.resolve().then(()=>(Pl(),Pf))).ballAt(e);fe.poseOnly(s,e,r),fe.ball.position.copy(r),fe.cam.fov=38,fe.cam.updateProjectionMatrix(),fe.look([1+n[0],1.7,6.3+n[1]],[1,1.75,6.3]),fe.S.dof=[0,5,0],fe.S.tint=[1.3,1.3,1.3],Wn.cut=!0,Hi()},window.face=async(e,n,s,r)=>{await window.at(e);let o=fe.actors[n].ch.B.head.getWorldPosition(new z);o.y+=.08,fe.cam.fov=r,fe.cam.updateProjectionMatrix(),fe.look([o.x+s[0],o.y+s[1],o.z+s[2]],[o.x,o.y,o.z]),fe.S.dof=[60,Math.hypot(...s),12],Wn.cut=!0,Hi()},window.santa=mo,window.ready=1;return}zi.has("film")&&Th(+zi.get("film")||0),Ch=performance.now()/1e3,Vf()}function U_(){let i=e=>{document.body.classList.toggle("outside",e=="wait"||e=="pw");for(let n of document.querySelectorAll(".sheet"))n.classList.toggle("on",n.id==e)};rr&&(de("#i1").placeholder="Vorschau: Danke",de("#i2").placeholder="Marvin Eckert"),Fl("#pw",e=>rr&&Nl(e)!==!0&&Ul(e)===!0?"Das ist das L\xF6sungswort f\xFCr das Tor. Hier kommt \u201EDanke\u201C rein.":Nl(e),()=>i("riddle")),Fl("#riddle",Ul,()=>Gf());let t=()=>{Date.now()>=new Date(di.target)||Oh?i("pw"):(i("wait"),Bh(),setTimeout(t,1e3))};t()}N_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
