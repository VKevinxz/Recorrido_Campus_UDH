// Luz rebotada precalculada: 15 456 sondas alrededor y dentro de los siete edificios, para siete horas del día.
// La genera herramientas/hornear-luz.mjs con trazado de rayos (cielo, sol y cuatro rebotes con el color de cada superficie).
import * as T from 'three'; import { PAB, local } from './plan.js'; import { encadena } from './efectos.js'; import archivo from './assets/luz.bin?url';
const HORAS = [6.5, 7.25, 9.5, 13.5, 16, 17, 17.5], NU = 23, NV = 8, NY = 12, NH = 7, NB = 7, N = NU * NV * NY * NB, HP = 3.2;
const vacia = () => { const t = new T.Data3DTexture(new Uint16Array(4), 1, 1, 1); t.type = T.HalfFloatType; t.needsUpdate = true; return t; };
const U = { gR: { value: vacia() }, gG: { value: vacia() }, gB: { value: vacia() }, gK: { value: 0 }, gF: { value: 1 }, gC: { value: PAB.map(p => new T.Vector3(p.c[0], -p.c[1], p.n)) } }; let D = null;
export const intensidad = U.gK;
export async function cargaLuz() {
  try { const r = await fetch(archivo); let b = await r.arrayBuffer(); const c = new Uint8Array(b, 0, 2); if (c[0] === 31 && c[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const mx = new Float32Array(b, 0, NH), q = new Uint8Array(b, NH * 4); if (q.length !== N * NH * 12) throw new Error('tamaño'); D = new Float32Array(N * NH * 12); let o = 0;
    for (let h = 0; h < NH; h++) for (let k = 0; k < 3; k++) for (let e = 3; e >= 0; e--) { let a = 0; for (let i = 0; i < N; i++) { a = (a + q[o++]) & 255; const p = ((h * 3 + k) * N + i) * 4; D[p + e] = e === 3 ? (a / 255) ** 2 * mx[h] : (a - 128) / 127 * 2 * D[p + 3]; } }
    for (const k of ['gR', 'gG', 'gB']) { const t = new T.Data3DTexture(new Uint16Array(N * 4), NU, NV, NY * NB); t.type = T.HalfFloatType; t.minFilter = t.magFilter = T.LinearFilter; U[k].value = t; } U.gK.value = 1;
  } catch (e) { D = null; console.warn('Sin luz rebotada:', e.message); }
}
// mezcla las dos horas vecinas
export function horaLuz(h) { if (!D) return; let a = 0; while (a < NH - 2 && h > HORAS[a + 1]) a++; const f = Math.max(0, Math.min(1, (h - HORAS[a]) / (HORAS[a + 1] - HORAS[a]))), H = T.DataUtils.toHalfFloat; ['gR', 'gG', 'gB'].forEach((k, c) => { const t = U[k].value, o = t.image.data, A = (a * 3 + c) * N * 4, B = A + 3 * N * 4; for (let i = 0; i < o.length; i++) o[i] = H(D[A + i] * (1 - f) + D[B + i] * f); t.needsUpdate = true; }); let s = 0, n = 0; for (let i = 0; i < N; i++) { const m = c => { const A = (a * 3 + c) * N * 4 + i * 4 + 3; return D[A] * (1 - f) + D[A + 3 * N * 4] * f; }; med[i] = .3 * m(0) + .59 * m(1) + .11 * m(2); const v = Math.floor(i / NU) % NV; if (v === 0 || v === 7) { s += med[i]; n++; } } ref = s / n; U.gF.value = ref; }
// luz media que recibe la cámara respecto del exterior; sirve para adaptar la exposición como lo hace el ojo
const med = new Float32Array(N); let ref = 1;
export function luzEn(x, y, h) { if (!D) return 1; for (let b = 0; b < NB; b++) { const p = PAB[b], [u, v] = local(p, x, y), z = h - p.piso; if (Math.abs(u) > 24.5 || Math.abs(v) > 9.5 || z < -.5 || z > p.n * HP) continue; const k = Math.max(0, Math.min(p.n - 1, Math.floor(z / HP))), U_ = (u + 27.5) / 2.5, i = Math.floor(U_), f = U_ - i, j = v < -6 ? 1 : v < -2.4 ? 2 : v < 0 ? 3 : v < 2.4 ? 4 : v < 6 ? 5 : 6, at = i => med[((b * NY + k * 2) * NV + j) * NU + i]; return Math.min(1, Math.pow((at(i) * (1 - f) + at(Math.min(NU - 1, i + 1)) * f) / ref, .64)); } return 1; }
// interior: corredores y escaleras; exterior: fachadas. Reemplaza la luz ambiental uniforme por la de las sondas.
const PRE = `varying vec3 vG_,vGn_;varying float vGi_,vGp_;uniform highp sampler3D gR,gG,gB;uniform float gK,gF;
 float gv_(float v){float a=abs(v),i=a<1.2?a/2.4:a<4.5?.5+(a-1.2)/3.3:a<7.5?1.5+(a-4.5)/3.:2.5+(a-7.5)/5.5;return 3.5+sign(v)*min(i,3.5);}`;
const VTX = `#include <begin_vertex>
 vG_=position;vGn_=normalize(mat3(modelMatrix)*normal);vGi_=-1.;vGp_=1.;for(int i=0;i<7;i++)if(distance(modelMatrix[3].xz,gC[i].xy)<.02){vGi_=float(i);vGp_=gC[i].z;}`;
export function rebote(m, dentro) {
  const f = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vG_,vGn_;varying float vGi_,vGp_;uniform vec3 gC[7];').replace('#include <begin_vertex>', VTX);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PRE).replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
 if(vGi_>-.5&&gK>0.){ vec3 nw=normalize(vGn_)*faceDirection; vec3 nl=normalize(cross(dFdx(vG_),dFdy(vG_))); vec3 q=vec3(vG_.x,vG_.y,-vG_.z); nl=vec3(nl.x,nl.y,-nl.z);
 ${dentro ? `q+=nl*.8; if(!(abs(vG_.x)>17.&&abs(vG_.z)>2.3)){float k=min(floor((vG_.y+nl.y*.3+.02)/${HP}),vGp_-1.);q.y=k*${HP}+clamp(q.y-k*${HP},.8,2.2);} q.z=clamp(q.z,-7.5,7.5);`
      : `if(abs(vG_.z)>8.5)q.z=q.z>0.?13.:-13.; else if(abs(vG_.x)>22.)q.x=q.x>0.?27.5:-27.5; else {q+=nl*.8;q.z=clamp(q.z,-7.5,7.5);}`}
 float ky=floor(clamp(q.y/${HP},0.,5.999)),fy=q.y-ky*${HP}; float yy=clamp(ky*2.+(fy<.8?(fy-.8)/1.8:fy<2.2?(fy-.8)/1.4:1.+(fy-2.2)/1.8),0.,11.);
 vec3 w=vec3((q.x+27.5)/2.5+.5,gv_(q.z)+.5,yy+.5+vGi_*12.)/vec3(23.,8.,84.); vec4 nn=vec4(nw,1.);
 vec4 tR=texture(gR,w),tG=texture(gG,w),tB=texture(gB,w); vec3 gi=max(vec3(dot(tR,nn),dot(tG,nn),dot(tB,nn)),max(vec3(.004),${dentro ? '.3' : '0.'}*vec3(tR.w,tG.w,tB.w)))*gK; /* a contraluz el armónico da negativo: queda un mínimo de luz ambiente */ const vec3 lu=vec3(.3,.59,.11);
 { float l=dot(gi,lu); ${dentro ? 'float pc=.46,sa=.38;' : 'bool re=abs(vG_.z)<8.5&&abs(vG_.x)<22.; float pc=re?.4:.2,sa=re?.6:.85;'} gi=mix(vec3(l),gi,sa)*pow(clamp(gF/l,1.,80.),pc); } // la cámara compensa contraste y balance de blancos dentro del edificio
 float oc=min(1.,dot(gi,lu)/max(.01,dot(iblIrradiance,lu))); iblIrradiance=gi; radiance*=${dentro ? 'oc*oc' : 'oc'}; }`); };
  Object.defineProperty(f, 'name', { value: 'rebote' + (dentro ? 'I' : 'E') }); encadena(m, f);
}
