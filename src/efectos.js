// Efectos de imagen: luz volumétrica con sombras, neblina de valle, penumbras, follaje translúcido y desgaste de muros.
import * as T from 'three'; import { Pass, Effect } from 'postprocessing';
export const SOL = 880, KS = .012; // rango de profundidad de la cámara de sombras (m) y tamaño aparente del sol
// ---------- Sombras de contacto: nítidas cerca del objeto y suaves al alejarse
export function penumbras() {
  const a = T.ShaderChunk.shadowmap_pars_fragment, v = a.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )'), j = a.indexOf('float getShadow( sampler2D shadowMap', a.indexOf('float getShadow(', v) + 20), i = a.lastIndexOf('#else', j), f = a.indexOf('#endif', a.indexOf('return mix( 1.0, shadow, shadowIntensity );', j)); if (v < 0 || j < 0 || i < v || f < j) { console.warn('Penumbras no disponibles con esta versión de three'); return false; }
  T.ShaderChunk.shadowmap_pars_fragment = a.slice(0, i) + `#else
 float ign_(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 vec2 vog_(int i,float n,float f){float r=sqrt((float(i)+.5)/n),t=float(i)*2.399963+f;return vec2(cos(t),sin(t))*r;}
 float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
  shadowCoord.xyz/=shadowCoord.w; float z=shadowCoord.z+shadowBias; vec2 u=shadowCoord.xy; if(u.x<0.||u.x>1.||u.y<0.||u.y>1.||z>1.)return 1.;
  float px=1./shadowMapSize.x,sr=max(shadowRadius*.03,2.5*px),f=ign_(gl_FragCoord.xy)*6.2831853,b=0.,n=0.,sb=${KS.toFixed(4)}/shadowRadius*.55;
  for(int i=0;i<12;i++){vec2 o=vog_(i,12.,f)*sr;float d=textureLod(shadowMap,u+o,0.).r;if(d<z-length(o)*sb){b+=d;n+=1.;}}
  if(n<.5)return 1.; b/=n; float r=clamp((z-b)*shadowRadius,1.3*px,sr),s=0.,zz=z-r*sb;
  for(int i=0;i<PCSS_N;i++)s+=step(zz,textureLod(shadowMap,u+vog_(i,float(PCSS_N),f)*r,0.).r);
  return mix(1.,s/float(PCSS_N),shadowIntensity); }
`.replaceAll('PCSS_N', '20') + a.slice(f); return true;
}
// ---------- Hojas que dejan pasar la luz
const PARS = T.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', `vec3 irradiance = dotNL * directLight.color;
 { float haz=pow(saturate(dot(-geometryViewDir,directLight.direction)),4.); float env=saturate(.55-.45*dot(geometryNormal,directLight.direction)); reflectedLight.directDiffuse+=directLight.color*material.diffuseColor*vec3(1.3,1.45,.5)*(env*.30+haz*.85)*RECIPROCAL_PI; }`);
export const translucido = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', PARS); };
// ---------- Muros: escurrimientos bajo las vigas, polvo al pie y manchas suaves
const RU = '\n#ifndef RUIDO_\n#define RUIDO_\nfloat hd_(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y*37.);} float nd_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hd_(i),hd_(i+vec2(1,0)),f.x),mix(hd_(i+vec2(0,1)),hd_(i+vec2(1,1)),f.x),f.y);}\n#endif\n';
export const encadena = (m, f) => { const a = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { a?.call(m, s, r); f(s); }; const k = (m.userData.fx = (m.userData.fx || '') + f.name); m.customProgramCacheKey = () => a.toString() + k; };
export function desgaste(m, HP, fuerza = 1) { m.userData.fx = (m.userData.fx || '') + fuerza; encadena(m, function desgaste(s) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vD_,vN_;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD_=position;vN_=normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vD_,vN_;' + RU).replace('#include <map_fragment>', `#include <map_fragment>
 if(abs(vN_.y)<.5){ float u=abs(vN_.x)>abs(vN_.z)?vD_.z:vD_.x; u+=vN_.x*31.7+vN_.z*17.3; float y=vD_.y,p=fract(y/${HP.toFixed(2)}+.999); float ch=smoothstep(.56,.95,nd_(vec2(u*5.,y*.35)))*.6+smoothstep(.62,.95,nd_(vec2(u*17.,y*.6+9.)))*.4; float baja=smoothstep(.25,1.,p); float su=smoothstep(.9,0.,y+.6)*(.5+.5*nd_(vec2(u*2.,y*3.))); float ma=smoothstep(.55,.85,nd_(vec2(u*.45,y*.4)));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.70,.66),${(fuerza).toFixed(2)}*clamp(ch*baja*.27+su*.42+ma*.10,0.,.75)); }`); }); }
// ---------- Adobe: revoque de barro a trozos, coronación lavada por la lluvia y pie húmedo
export function barro(m) { encadena(m, function barro(s) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vD_;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD_=position;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vD_;' + RU).replace('#include <color_fragment>', `#include <color_fragment>
 { vec2 p=vec2(vD_.x*.86-vD_.z*.51,vD_.y); float n=nd_(p*.55)*.5+nd_(p*1.9+3.)*.3+nd_(p*6.+7.)*.2,re=smoothstep(.50,.60,n); vec3 ba=vec3(.200,.152,.112)*(.78+.44*nd_(p*3.1+20.)); diffuseColor.rgb=mix(diffuseColor.rgb,ba,re*.88); float ch=smoothstep(.55,.9,nd_(vec2(p.x*4.,p.y*.5))); diffuseColor.rgb*=1.-.28*ch; diffuseColor.rgb*=.86+.28*nd_(p*.23+40.); }`); }); }
// ---------- Aristas: redondeo que atrapa la luz y pintura saltada en los cantos
export function bisel(m, radio = .025, gasto = 1) { m.userData.bisel = radio; const f = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aE;varying vec4 vE_;varying vec3 vEp_;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE_=aE;vEp_=position;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vE_;varying vec3 vEp_;' + RU).replace('#include <map_fragment>', `#include <map_fragment>
 { vec4 d=mix(vec4(9.),-vE_-1.,step(vE_,vec4(-.5))); float e=min(min(d.x,d.y),min(d.z,d.w)); if(e<.035){ vec2 p=vec2(vEp_.x+vEp_.z*1.31,vEp_.y*1.07+vEp_.z*.61); float n=nd_(p*7.)*.5+nd_(p*23.)*.32+nd_(p*71.)*.18; float s=smoothstep(.034,.0,e); float sa=smoothstep(.70,.75,n*.80+s*.17)*${gasto.toFixed(2)}; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.42,.375)*(.75+.5*nd_(p*140.)),sa*.8); diffuseColor.rgb*=1.-.10*s*smoothstep(.35,.7,n); } }`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 { vec4 ex=dFdx(vE_),ey=dFdy(vE_); vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,nonPerturbedNormal),r2=cross(nonPerturbedNormal,sx); float dt=dot(sx,r1),R=${radio.toFixed(4)},pix=max(length(sx),length(sy)); float R2=max(R,pix*.9),fu=clamp(R*3./pix,0.,1.);
 if(abs(dt)>1e-12&&fu>.02)for(int i=0;i<4;i++){ float d=-vE_[i]-1.; if(vE_[i]<-.5&&d<R2){ vec3 g=(r1*ex[i]+r2*ey[i])/dt; float t=1.-d/R2; normal+=g*t*t*fu; } } normal=normalize(normal); }`); }; Object.defineProperty(f, 'name', { value: 'bisel' + radio + '_' + gasto }); encadena(m, f); }
// ---------- Relieve profundo: el rayo de vista entra en la textura de alturas (blanco = saliente)
const UVP = (n, c) => T.ShaderChunk[n].replaceAll(c, 'uvP_');
export function hondo(m, alt, prof) { const f = s => { s.uniforms.tAlt = { value: alt }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tAlt;').replace('#include <map_fragment>', `vec2 uvP_=vMapUv; { vec3 V=normalize(vViewPosition),Nn=normalize(vNormal)*(gl_FrontFacing?1.:-1.),sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,Nn),r2=cross(Nn,sx); vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv); float dt=dot(sx,r1),nv=max(.12,dot(V,Nn)),le=1.-smoothstep(7.,14.,length(vViewPosition));
 if(abs(dt)>1e-14&&le>0.){ vec3 gu=(r1*ux.x+r2*uy.x)/dt,gv=(r1*ux.y+r2*uy.y)/dt,L=-V/nv; vec2 paso=vec2(dot(L,gu),dot(L,gv))*${prof.toFixed(4)}*le/14.; float h=1.,a=1.,b=1.; vec2 u=vMapUv; for(int i=0;i<14;i++){ a=textureGrad(tAlt,u,ux,uy).r; if(a>=h)break; b=a; u+=paso; h-=1./14.; } float q=clamp((a-h)/max(1e-3,(a-h)+(h+1./14.-b)),0.,1.); uvP_=u-paso*q; } }
` + UVP('map_fragment', 'vMapUv')).replace('#include <roughnessmap_fragment>', UVP('roughnessmap_fragment', 'vRoughnessMapUv')).replace('#include <normal_fragment_maps>', UVP('normal_fragment_maps', 'vNormalMapUv')); }; Object.defineProperty(f, 'name', { value: 'hondo' + prof }); encadena(m, f); }
// ---------- Pisos de corredor: reflejan la claridad de los extremos abiertos
export const cBrillo = { value: new T.Color(1, 1, 1) };
export function brillo(m, HP) { encadena(m, function brillo(s) { s.uniforms.cBr = cBrillo; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vB_;varying vec3 vO_;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB_=position;vO_=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB_;varying vec3 vO_;uniform vec3 cBr;' + RU).replace('#include <aomap_fragment>', `#include <aomap_fragment>
 if(abs(vB_.x)<24.9){ vec3 d=normalize(vB_-vO_); float w=(nd_(vB_.xz*2.3)-.5)*.02; vec3 q=vec3(d.x,max(1e-3,-d.y)+w*.4,d.z+w); float fr=.06+.94*pow(1.-clamp(-d.y,0.,1.),3.6); float ju=smoothstep(.0,.02,min(abs(fract(vB_.x/.33)-.5),abs(fract(vB_.z/.33)-.5)));
  float X=q.x>0.?24.6:-24.6,t=(X-vB_.x)/(abs(q.x)<1e-3?1e-3:q.x),z=vB_.z+q.z*t,y=q.y*t,b=.12+t*.05; float o=smoothstep(1.55+b,1.55-b,abs(z))*smoothstep(1.0-b,1.0+b,y)*smoothstep(2.75+b,2.75-b,y)*step(0.,t);
  float sue=smoothstep(1.0+b,.2,y)*smoothstep(1.55+b,1.55-b,abs(z))*.10; reflectedLight.indirectSpecular+=cBr*fr*(o*.3+sue*.5)*(.75+.25*ju)*(.8+.4*nd_(vB_.xz*.9)); }`); }); }
// ---------- Luz volumétrica: recorre el rayo de cámara leyendo el mapa de sombras a media resolución
const VS = 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}';
export class Volumen extends Pass {
  constructor(cam, luz, { pasos = 32, pcf = false } = {}) {
    super('Volumen'); this.needsDepthTexture = true; this.cam = cam; this.luz = luz; this.pasos = pasos; const o = { type: T.HalfFloatType, depthBuffer: false, format: T.RGFormat }; this.a = new T.WebGLRenderTarget(1, 1, o); this.b = new T.WebGLRenderTarget(1, 1, o);
    const U = this.U = { tD: { value: null }, tS: { value: null }, tA: { value: null }, tC: { value: null }, iP: { value: new T.Matrix4() }, cW: { value: new T.Matrix4() }, sM: { value: new T.Matrix4() }, cP: { value: new T.Vector3() }, S: { value: new T.Vector3() }, px: { value: new T.Vector2() }, dir: { value: new T.Vector2() }, cS: { value: new T.Color() }, cN: { value: new T.Color() }, haz: { value: .02 }, nie: { value: .0003 }, nf: { value: new T.Vector2(.12, 11000) } };
    const PRE = `precision highp float; precision highp sampler2D; precision highp sampler2DShadow; varying vec2 vUv; uniform sampler2D tD,tA,tC; uniform ${pcf ? 'sampler2DShadow' : 'sampler2D'} tS; uniform mat4 iP,cW,sM; uniform vec3 cP,S,cS,cN; uniform vec2 px,dir,nf; uniform float haz,nie;
 vec3 mundo_(vec2 u,out float D){float d=texture2D(tD,u).r;vec4 v=iP*vec4(vec3(u,d)*2.-1.,1.);vec3 w=(cW*vec4(v.xyz/v.w,1.)).xyz-cP;D=length(w);return w/D;}`;
    const mk = fs => new T.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: PRE + fs, depthTest: false, depthWrite: false, toneMapped: false });
    this.m1 = mk(`float som(vec3 p){vec4 c=sM*vec4(p,1.);vec3 q=c.xyz/c.w;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;${pcf ? 'return texture(tS,vec3(q.xy,q.z-.0004));' : 'return step(q.z-.0004,textureLod(tS,q.xy,0.).r);'}}
 void main(){float D;vec3 d=mundo_(vUv,D);float m=min(D,150.),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.,t0=0.;const float N=${Math.max(1, pasos)}.;
 for(float i=0.;i<N;i++){float f=(i+j)/N,t=m*pow(f,1.6),dt=m*1.6*pow(f,.6)/N;vec3 p=cP+d*t;float g=.0329*(p.x-283.)+.0672*(p.z-240.);a+=som(p)*exp(-max(p.y-g,0.)*.085)*exp(-t*.006)*dt;}
 gl_FragColor=vec4(a,min(D,2000.),0.,1.);}`);
    this.m2 = mk(`void main(){vec2 c=texture2D(tA,vUv).rg;float s=c.r,w=1.;for(int i=1;i<=4;i++)for(int k=-1;k<=1;k+=2){vec2 q=texture2D(tA,vUv+dir*float(i*k)).rg;float e=exp(-float(i*i)*.09)*exp(-abs(q.g-c.g)/(.03*c.g+.15));s+=q.r*e;w+=e;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`);
    this.m3 = mk(`void main(){vec3 c=texture2D(tC,vUv).rgb;float D;vec3 d=mundo_(vUv,D);float z=min(D,2000.),mu=max(dot(d,S),0.);
 float H=48.,h0=exp(-clamp((cP.y+34.)/H,-1.,8.)),k=d.y/H,L=min(D,5200.),I=abs(k)<1e-5?L:(1.-exp(-clamp(L*k,-4.,60.)))/k;float n=1.-exp(-nie*h0*max(I-60.,0.)); n=min(n,.82); vec3 fc=cN+mix(cS,vec3(dot(cS,vec3(.3,.6,.1))),.3)*(pow(mu,6.)*.10+pow(mu,2.)*.05); c=mix(c,fc,n);
 ${pasos ? `float s=0.,w=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i&1),float(i>>1))-.5)*px;vec2 q=texture2D(tA,vUv+o).rg;float e=1./(.02+abs(q.g-z)/(z*.05+.1));s+=q.r*e;w+=e;}s/=w; float g=.55,f=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.25; vec3 ad=mix(cS,vec3(dot(cS,vec3(.3,.6,.1))),.38)*haz*s*(f*.95+.17); c+=ad/(1.+dot(ad,vec3(.3333))*.9);` : ''}
 gl_FragColor=vec4(c,1.);}`);
  }
  setDepthTexture(t) { this.U.tD.value = t; }
  setSize(w, h) { const a = Math.max(1, w >> 1), b = Math.max(1, h >> 1); this.a.setSize(a, b); this.b.setSize(a, b); this.U.px.value.set(1 / a, 1 / b); }
  hora(zs) { const k = zs.k; this.U.S.value.copy(zs.s.v); this.U.cS.value.copy(zs.cS); this.U.cN.value.setRGB(.62, .57, .56).lerp(new T.Color(.60, .69, .79), k); this.U.haz.value = T.MathUtils.lerp(.0175, .0052, k) * T.MathUtils.smoothstep(zs.s.alt, -.02, .12); this.U.nie.value = T.MathUtils.lerp(.00060, .00017, k); }
  render(r, ent, sal) { const c = this.cam, U = this.U, mapa = this.luz.shadow.map; U.iP.value.copy(c.projectionMatrixInverse); U.cW.value.copy(c.matrixWorld); U.cP.value.setFromMatrixPosition(c.matrixWorld); U.sM.value.copy(this.luz.shadow.matrix); U.tC.value = ent.texture;
    const pasa = (m, d) => { this.fullscreenMaterial = m; r.setRenderTarget(d); r.render(this.scene, this.camera); };
    if (this.pasos && mapa) { U.tS.value = mapa.depthTexture; pasa(this.m1, this.a); U.tA.value = this.a.texture; U.dir.value.set(U.px.value.x, 0); pasa(this.m2, this.b); U.tA.value = this.b.texture; U.dir.value.set(0, U.px.value.y); pasa(this.m2, this.a); U.tA.value = this.a.texture; }
    pasa(this.m3, this.renderToScreen ? null : sal); }
  dispose() { this.a.dispose(); this.b.dispose(); this.m1.dispose(); this.m2.dispose(); this.m3.dispose(); }
}
// ---------- Grano de película: más visible en medios tonos, casi nulo en blancos y negros
export class Grano extends Effect { constructor(k = .055) { super('Grano', `uniform float k; float gr(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void mainImage(const in vec4 c,const in vec2 uv,out vec4 o){vec2 p=floor(uv*resolution/max(1.,resolution.y/1080.))+fract(time*7.31)*vec2(911.,457.);float n=gr(p)+gr(p+17.7)-1.,l=clamp(dot(c.rgb,vec3(.3,.59,.11)),0.,1.);o=vec4(max(vec3(0.),c.rgb+n*k*sqrt(l)*(1.-l*.6)),c.a);}`, { uniforms: new Map([['k', new T.Uniform(k)]]) }); } }
// ---------- Revelado: negros y contraste medidos en los videos. Se aplica después del mapeo de tonos, en valores de pantalla.
const REVELA = `vec3 revela_(vec3 c){ c=pow(clamp(c,0.,1.),vec3(.4545)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,.94); c=max(vec3(0.),c-.050)/.950; c=mix(c,c*c*(3.-2.*c),.34); return pow(c,vec3(2.2)); }`;
export class Revelado extends Effect { constructor() { super('Revelado', REVELA + ' void mainImage(const in vec4 c,const in vec2 uv,out vec4 o){o=vec4(revela_(c.rgb),c.a);}'); } }
// sin composición de efectos (calidad ligera) el mismo revelado va dentro del mapeo de tonos
T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', REVELA + ' vec3 CustomToneMapping( vec3 color ) { return revela_(NeutralToneMapping(color)); }');
// ---------- Reflejo propio por edificio: cada ventana refleja lo que tiene alrededor
export class Reflejos {
  constructor(r, s, grupos, N, mats) { this.r = r; this.s = s; this.g = grupos; this.pm = new T.PMREMGenerator(r); this.rt = new T.WebGLCubeRenderTarget(N, { type: T.HalfFloatType }); this.cc = new T.CubeCamera(.5, 9000, this.rt); s.add(this.cc); this.v = []; this.mat = grupos.map(g => { const cl = new Map(); g.traverse(o => { if (o.isMesh && mats.includes(o.material)) { if (!cl.has(o.material)) { const c = o.material.clone(); c.onBeforeCompile = o.material.onBeforeCompile; cl.set(o.material, c); } o.material = cl.get(o.material); } }); return [...cl.values()]; }); this.n = -1; }
  pide() { this.n = 0; }
  // uno por llamada, para no cortar la fluidez
  avanza() { if (this.n < 0 || this.n >= this.g.length) return false; const i = this.n++, g = this.g[i], tm = this.r.toneMapping, ve = g.visible; this.r.toneMapping = T.NoToneMapping; g.visible = false; this.cc.position.set(g.position.x, g.position.y + 9, g.position.z); this.cc.updateMatrixWorld(true); this.cc.update(this.r, this.s); g.visible = ve; this.r.toneMapping = tm; const t = this.pm.fromCubemap(this.rt.texture); for (const m of this.mat[i]) { m.envMap = t.texture; m.envMapIntensity = 1.35; m.needsUpdate = !m.userData.ya; m.userData.ya = 1; } this.v[i]?.dispose(); this.v[i] = t; return true; }
}
