import * as THREE from 'three';
const VS = 'out vec2 vUv; void main(){ vUv=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(vUv*2.-1.,0.,1.); }';
export class Post {
  constructor(r, q) {
    this.r = r; this.q = q; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); this.mesh = new THREE.Mesh(g); this.mesh.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.mesh);
    const mk = (fs, u) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;' + VS, fragmentShader: 'precision highp float; precision highp int; in vec2 vUv; out vec4 o;\n' + fs, uniforms: u, depthTest: false, depthWrite: false });
    const V = v => ({ value: v });
    this.lens = mk(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uInv,uPrev; uniform vec2 uRes; uniform vec4 uDof; uniform float uNear,uFar,uMB; uniform float uSeed;
      float lz(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }
      float coc(float z){ return min(uDof.x*abs(1./z-1./uDof.y),uDof.z)*uRes.y/1080.; }
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ float d0=texture(tD,vUv).r; float z0=lz(d0); vec4 wp=uInv*vec4(vUv*2.-1.,d0*2.-1.,1.); wp/=wp.w; vec4 pp=uPrev*vec4(wp.xyz,1.); vec2 vel=pp.w>0.?(vUv-(pp.xy/pp.w*.5+.5))*uMB:vec2(0.); float vl=length(vel*uRes); float mx=.045*uRes.y; vel*=min(1.,mx/max(vl,1e-4)); vl=min(vl,mx);
        vec3 c0=min(texture(tC,vUv).rgb,vec3(40.)); float C0=coc(z0); float j=ign(gl_FragCoord.xy);
        vec3 a=c0; float w=1.;
        ${q.dof ? `if(uDof.z>.1){ float R=uDof.z*uRes.y/1080.; float rad=.6; float ang=j*6.283; const int N=${q.dof}; for(int i=0;i<N;i++){ float f=sqrt((float(i)+.5)/float(N)); ang+=2.39996; vec2 of=vec2(cos(ang)*.80,sin(ang))*f*R; vec2 u=vUv+of/uRes; float zs=lz(texture(tD,u).r); float cs=coc(zs); if(zs>z0) cs=min(cs,C0*2.); float k=smoothstep(f*R-1.,f*R+1.,cs+.0); vec3 s=min(texture(tC,u).rgb,vec3(40.)); a+=s*k; w+=k; } }` : ''}
        a/=w;
        if(vl>1.2){ vec3 m=a; float mw=1.; for(int i=0;i<${q.mb};i++){ vec2 u=vUv+vel*((float(i)+j)/${q.mb}.-.5); float zs=lz(texture(tD,u).r); float k=step(z0*.92,zs); m+=min(texture(tC,u).rgb,vec3(40.))*k; mw+=k; } a=mix(a,m/mw,smoothstep(1.2,4.,vl)); }
        o=vec4(any(isnan(a))?vec3(0.):a,1.); }`, { tC: V(null), tD: V(null), uInv: V(new THREE.Matrix4()), uPrev: V(new THREE.Matrix4()), uRes: V(new THREE.Vector2()), uDof: V(new THREE.Vector4()), uNear: V(.1), uFar: V(1), uMB: V(0), uSeed: V(0) });
    this.down = mk(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 k(vec2 u){ vec3 c=texture(t,u).rgb; return c; } float kw(vec3 c){ return 1./(1.+max(c.r,max(c.g,c.b))); } void main(){ vec3 a=k(vUv+px*vec2(-1,-1)),b=k(vUv+px*vec2(1,-1)),c=k(vUv+px*vec2(-1,1)),d=k(vUv+px*vec2(1,1)),e=k(vUv); vec3 s; if(first>.5){ float wa=kw(a),wb=kw(b),wc=kw(c),wd=kw(d),we=kw(e)*2.; s=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we); s=max(s-.75,0.)*(1.); s=min(s,vec3(24.)); } else { vec3 f=k(vUv+px*vec2(-2,0))+k(vUv+px*vec2(2,0))+k(vUv+px*vec2(0,-2))+k(vUv+px*vec2(0,2)); s=(a+b+c+d)*.15+e*.16+f*.06; } o=vec4(s,1.); }`, { t: V(null), px: V(new THREE.Vector2()), first: V(0) });
    this.up = mk(`uniform sampler2D t,b; uniform vec2 px; uniform float k; void main(){ vec3 s=texture(t,vUv).rgb*4.; for(int i=-1;i<2;i+=2){ s+=(texture(t,vUv+px*vec2(i,0)).rgb+texture(t,vUv+px*vec2(0,i)).rgb)*2.; s+=texture(t,vUv+px*vec2(i,i)).rgb+texture(t,vUv+px*vec2(i,-i)).rgb; } o=vec4(texture(b,vUv).rgb+s/16.*k,1.); }`, { t: V(null), b: V(null), px: V(new THREE.Vector2()), k: V(1) });
    this.film = mk(`uniform sampler2D t,tB,tS; uniform vec2 uRes; uniform float uT,uExp,uFade,uFlash,uBloom,uShock; uniform vec2 uShockP; uniform vec3 uTint;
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
        c*=uFade; o=vec4(c,1.); }`, { t: V(null), tB: V(null), tS: V(null), uRes: V(new THREE.Vector2()), uT: V(0), uExp: V(1), uFade: V(1), uFlash: V(0), uBloom: V(.10), uShock: V(0), uShockP: V(new THREE.Vector2(.5, .5)), uTint: V(new THREE.Vector3(1, 1, 1)) });
    this.streak = mk(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-14;i<15;i++){ float k=exp(-abs(float(i))*.16); s+=max(texture(t,vUv+vec2(float(i)*px.x*2.2,0.)).rgb-1.2,0.)*k; w+=k; } o=vec4(s/w,1.); }`, { t: V(null), px: V(new THREE.Vector2()) });
    this.prev = new THREE.Matrix4(); this.vp = new THREE.Matrix4(); this.cut = true;
  }
  size(w, h) {
    for (const t of this.all || []) t.dispose(); const o = { type: THREE.HalfFloatType, depthBuffer: false }; const d = new THREE.DepthTexture(w, h); d.type = THREE.UnsignedIntType;
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.q.msaa, depthTexture: d }); this.rl = new THREE.WebGLRenderTarget(w, h, o); this.b = []; this.c = []; let x = w, y = h; for (let i = 0; i < 6; i++) { x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); this.b.push(new THREE.WebGLRenderTarget(x, y, o)); this.c.push(new THREE.WebGLRenderTarget(x, y, o)); }
    this.st = new THREE.WebGLRenderTarget(Math.max(2, w >> 3), Math.max(2, h >> 3), o); this.all = [this.rt, this.rl, ...this.b, ...this.c, this.st]; this.w = w; this.h = h; this.cut = true;
  }
  pass(m, t) { this.mesh.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam); }
  render(scene, cam, S) {
    const r = this.r; r.setRenderTarget(this.rt); r.render(scene, cam); this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (this.cut) { this.prev.copy(this.vp); this.cut = false; }
    let u = this.lens.uniforms; u.tC.value = this.rt.texture; u.tD.value = this.rt.depthTexture; u.uInv.value.copy(this.vp).invert(); u.uPrev.value.copy(this.prev); u.uRes.value.set(this.w, this.h); u.uDof.value.set(...S.dof, 0); u.uNear.value = cam.near; u.uFar.value = cam.far; u.uMB.value = S.mb; this.pass(this.lens, this.rl); this.prev.copy(this.vp);
    let src = this.rl; for (let i = 0; i < 6; i++) { u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.pass(this.down, this.b[i]); src = this.b[i]; }
    let up = this.b[5]; for (let i = 4; i >= 0; i--) { u = this.up.uniforms; u.t.value = up.texture; u.b.value = this.b[i].texture; u.px.value.set(1 / up.width, 1 / up.height); u.k.value = .95; this.pass(this.up, this.c[i]); up = this.c[i]; }
    this.streak.uniforms.t.value = this.b[2].texture; this.streak.uniforms.px.value.set(1 / this.st.width, 1 / this.st.height); this.pass(this.streak, this.st);
    u = this.film.uniforms; u.t.value = this.rl.texture; u.tB.value = up.texture; u.tS.value = this.st.texture; u.uRes.value.set(this.w, this.h); u.uT.value = S.t; u.uExp.value = S.exp; u.uFade.value = S.fade; u.uFlash.value = S.flash; u.uShock.value = S.shock; u.uShockP.value.set(...S.shockP); u.uTint.value.set(...S.tint); u.uBloom.value = S.bloom; this.pass(this.film, null);
  }
}
