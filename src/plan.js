// Plano métrico del campus (x = este, y = norte, en metros). Fuente: huellas OSM + relieve + videos.
import plano from './plano.json';
export { plano };
const S = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const suave = S;
const RAD = Math.PI / 180;
// Pabellones: centro, giro, pisos y particularidades vistas en los videos
export const PAB = [
  { id: 1, c: [258.1, -184.3], a: -0.8, n: 5, pend: .03, piso0: -1.6, zocalo: '#2f5f9e', letrero: 'P.A.   EDUCACIÓN BÁSICA,\n           INICIAL Y PRIMARIA', oeste: 0 },
  { id: 2, c: [191.7, -181.4], a: -0.7, n: 5, pend: .045, piso0: -3.25, zocalo: '#2f5f9e', rotulo: true, oeste: 0 },
  { id: 3, c: [128.4, -155.5], a: -11.2, n: 5, pend: .04, zocalo: '#2f5f9e', oeste: 1 },
  { id: 4, c: [63.3, -120.8], a: -33, n: 6, pend: .06, sotano: true, zocalo: '#7fb2dc', oeste: 1 },
  { id: 5, c: [1.3, -83.5], a: -33.1, n: 6, pend: .06, sotano: true, zocalo: '#7fb2dc', oeste: 1, ascensor: true },
  { id: 6, c: [-70.8, -42.4], a: -33.6, n: 6, pend: .02, zocalo: '#7fb2dc', pines: true, oeste: 0 },
  { id: 7, c: [31.2, 131.2], a: -30, n: 6, pend: .015, zocalo: '#7fb2dc', pines: true, aletas: true, oeste: 1 },
];
export const LARGO = 48, FONDO = 19;
function plano0(x, y) { // plano ajustado al modelo de elevación (6 % de pendiente hacia el río)
  let h = .0329 * (x - 283) - .0672 * (y + 240);
  h += 1.6 * S(-238, -203, y) * S(-60, 170, x);
  if (y < -240) h = .0329 * (x - 283) * (1 - .6 * S(140, 200, x)); // plano junto al portón, continuo hacia el oeste
  return h;
}
export function local(p, x, y) { const c = Math.cos(p.a * RAD), s = Math.sin(p.a * RAD), dx = x - p.c[0], dy = y - p.c[1]; return [dx * c + dy * s, -dx * s + dy * c]; }
export function mundo(p, u, v) { const c = Math.cos(p.a * RAD), s = Math.sin(p.a * RAD); return [p.c[0] + u * c - v * s, p.c[1] + u * s + v * c]; }
// Prados: el borde que mira a los edificios se retira para que quepan, como en los videos, jardín, calle pintada y vereda (3, 4 y 5) o jardín y vereda (2)
if (plano.verdes) { const mueve = (k, p, f) => { plano.verdes[k] = plano.verdes[k].map((q, i) => { const [u, v] = local(p, ...q), n = f(u, v, i); return n ? mundo(p, ...n) : q; }); };
  const N2 = { 5: [-23.6, 18.5], 6: [-22.8, 16.2], 7: [-20, 14.8], 8: [19.5, 15], 9: [28.4, 10.9], 10: [30.6, 11.1], 11: [31.9, 12.7], 12: [32.4, 15] }, N3 = { 8: [24.5, 18.8], 9: [27.2, 18.8], 10: [28.8, 19.8] };
  mueve('97', PAB[1], (u, v, i) => N2[i]); mueve('96', PAB[2], (u, v, i) => N3[i] || (v < 23.5 && [u, v + .8])); mueve('95', PAB[3], (u, v) => v < 23.5 && [u, v + 1]); mueve('94', PAB[4], (u, v) => v < 23.7 && [u, v + 1.4]); }
for (const p of PAB) { const e = mundo(p, 27, 0); p.piso = p.piso0 ?? plano0(e[0], e[1]) + .06; }
function H0(x, y) { // plano natural más la plataforma de cada edificio
  let h = plano0(x, y);
  for (const p of PAB) {
    // el patio de buses está a nivel con el Edificio 1: su plataforma sigue 17 m más hacia el norte y baja en un talud suave
    const [u, v] = local(p, x, y), patio = p.id === 1 && v > 0; const du = Math.max(0, Math.abs(u) - 28), dv = Math.max(0, Math.abs(v) - (patio ? 28 : 11.5));
    const R = patio ? 11 + 13 * S(8, 24, v) : 11, d = Math.hypot(du, dv); if (d > R) continue;
    const pad = p.piso - .06 - p.pend * Math.min(52, Math.max(0, 25 - u)) - (patio ? .012 * Math.max(0, v - 11.5) : 0);
    h += (pad - h) * (1 - S(0, R, d));
  }
  return h;
}
// Plaza de ingreso: terraza casi plana sostenida por muros
// Talud de césped entre la calle y la plaza, junto a la escalinata (foto del 28/12): muro bajo al frente (TF) y murete de la plaza detrás (TK)
const alisa = p => { for (let k = 0; k < 2; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(p[p.length - 1]); p = o; } return p; };
const parte = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const o = []; let j = 0; for (let k = 0; k <= n; k++) { const s = L[L.length - 1] * k / n; while (j < p.length - 2 && L[j + 1] < s) j++; const f = (s - L[j]) / (L[j + 1] - L[j] || 1); o.push([p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f]); } return o; };
// Lado sur del campus, detrás del Edificio 2 (fotos del 28/12 desde el 5.º piso). u corre a lo largo del muro perimétrico hacia la plaza y v hacia el Edificio 2.
export const SUR = { c: [195.6, -213.2], a: -30.3, vm: -7.9 }, sur = (u, v) => mundo(SUR, u, v), enSur = (x, y) => local(SUR, x, y);
export const ESCS = { x0: 193.55, x1: 195.55, y0: -204.05, y1: -201, n: 10 }, ESCP = { u0: 8.1, u1: 10.8, v0: 2.6, v1: 6.2, n: 9 }, RAMP = { u0: 6.4, u1: 9.2, v0: 6.6, v1: 15.4 }, RAM2 = { u0: 9.4, u1: 18.6, v0: 1.15, v1: 2.5 };
export const ySur = x => x < 195.6 ? -201.05 : -201 - (x - 195.6) * .11; // murete al pie del talud
export const PORT = { a: [154.4, -197.7], b: [135.6, -188.7] }; // línea del portón posterior
// terreno vecino que se ve desde el Edificio 2: vía de grava, lote con escombro y playa de estacionamiento
export const AFUERA = [[154.4, -197.9], [199.7, -225], [222, -238], [214, -254], [195, -276], [120, -268], [90, -242], [92, -174], [135.6, -189]];
export const PRADOS = [ // césped del lado sur
  [[166.3, -201.4], [193.2, -201.4], [193.2, -204], [166.3, -204.3]], [[195.9, -201.4], [208.3, -202.8], [206.3, -205], [195.9, -204]],
  [sur(-8.6, 4.8), sur(-8.6, -3.7), sur(-13.2, -3.7), sur(-14.6, -3), sur(-14.6, -.9), [178.5, -204.4], [190.6, -204.4]],
  [sur(-19.3, -7.5), sur(-19.3, -.8), [176, -204.4], [166.5, -204.3], [165.6, -200.4], [162.4, -198.9], [156.8, -195.8], sur(-42.5, -7.6)],
  [sur(-4, 6.6), sur(5.1, 11.6), sur(5.5, 6.8)], [sur(9.7, -7.6), sur(9.7, .8), sur(12.8, .8), sur(12.8, -7.6)]];
export const TF = parte(alisa([[226.83, -200.05], [224.4, -198.9], [221, -198.4], [215.2, -199.4], sur(9.4, 15.6), sur(9.4, 11), sur(9.4, 7), sur(10.8, 6.2)]), 44), TK = parte(alisa([[231.91, -206.48], [225, -204], [219.4, -203.2], [214.6, -204.6], [212.4, -207.6], [210.4, -211], sur(10.8, 6.2)]), 44), TALUD = [...TF, ...TK.slice(0, -1).reverse()];
export const taludEn = (t, f) => { const i = Math.min(43, t * 44 | 0), g = t * 44 - i, l = p => [p[i][0] + (p[i + 1][0] - p[i][0]) * g, p[i][1] + (p[i + 1][1] - p[i][1]) * g], a = l(TF), b = l(TK); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
const lejosDe = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const a = P[i], u = P[i + 1][0] - a[0], v = P[i + 1][1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(x - a[0] - u * t, y - a[1] - v * t)); } return m; };
export function talud(x, y) { const w = S(204, 213, -y), hf = (H(x, y) + .98) * (1 - w) + (hPlaza(x, y) - .25) * w, a = lejosDe(TF, x, y), b = lejosDe(TK, x, y), f = a / (a + b || 1), e = f * (.5 + f * (1.5 - f)); const dx = x - ESC.sup[0], dy = y - ESC.sup[1], t = dx * ESC.dir[0] + dy * ESC.dir[1], s = -dx * ESC.dir[1] + dy * ESC.dir[0]; return Math.min(hf + (hPlaza(x, y) - .4 - hf) * e, perfilEsc(t) + .5 + Math.max(0, s - 2.92) * .8); }
// altura del pasamuro de la escalinata del lado del talud
export const perfilEsc = t => { const a = hPlaza(...ESC.sup), b = H(ESC.sup[0] + ESC.dir[0] * ESC.largo, ESC.sup[1] + ESC.dir[1] * ESC.largo), k = t < 3.2 ? Math.max(0, t) / 6.4 : t < 5 ? .5 : .5 + Math.min(3.2, t - 5) / 6.4; return Math.max(a + (b - a) * k, b + .55); };
if (plano.plaza) { plano.plaza[98] = [[215.6, -206], [222.7, -213.1], [216.3, -217.7], [214.2, -217.5], [209.8, -213.4], [213, -208]]; plano.plaza[99] = [[220.4, -204.9], [226.5, -211.5], [232.4, -208.6], [230.8, -207.4], [225, -205.5]]; }
export const PLAZA = [[238.6, -202.6], [270, -202.4], [283, -202.6], [282, -222], [280, -237], [273, -243], [262, -250], [248, -252], [225, -238.5], sur(18.6, -7), sur(18.6, 2.6), sur(10.8, 2.6), ...[...TK].reverse(), [236.5, -202.86]];
export const hPlaza = (x, y) => .05 + .0125 * (x - 283);
export function dentro(pol, x, y) { let r = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const [a, b] = pol[i], [c, d] = pol[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; }
// Escalinata plaza -> Edificio 2
export const ESC = { sup: [234.3, -204.6], dir: [-.62, .785], ancho: 5.6, largo: 8.2 };
export function escalinata(x, y) {
  const dx = x - ESC.sup[0], dy = y - ESC.sup[1], t = dx * ESC.dir[0] + dy * ESC.dir[1], s = -dx * ESC.dir[1] + dy * ESC.dir[0];
  if (t < -.3 || t > ESC.largo || Math.abs(s) > ESC.ancho / 2) return null;
  const a = hPlaza(...ESC.sup), b = H(ESC.sup[0] + ESC.dir[0] * ESC.largo, ESC.sup[1] + ESC.dir[1] * ESC.largo);
  const f = t < 3.2 ? t / 3.2 * .5 : t < 5 ? .5 : .5 + (t - 5) / 3.2 * .5; return a + (b - a) * Math.min(1, Math.max(0, f));
}
// gradas cortas entre la plaza y el paseo del Edificio 1
export const GRA = { x0: 277.4, x1: 281.4, y0: -202.5, y1: -200.1, n: 8 };
const rampaSur = (x, y) => Hn(209.6, -199.8) + (terraza(204.6) - Hn(209.6, -199.8)) * Math.min(1, Math.max(0, (RAMP.v1 - enSur(x, y)[1]) / (RAMP.v1 - RAMP.v0)));
export function pasoSur(x, y) { // escaleras y rampas del lado sur; null si no hay ninguna
  if (x < 193 || x > 214 || y > -200.9 || y < -223) return null; if (x > ESCS.x0 && x < ESCS.x1 && y > ESCS.y0 && y < ESCS.y1) { const a = Hn(194.5, -200.7), b = terraza(194.5); return a + (b - a) * (ESCS.y1 - y) / (ESCS.y1 - ESCS.y0); }
  const [u, v] = enSur(x, y); if (u > ESCP.u0 && u < ESCP.u1 && v > ESCP.v0 && v < ESCP.v1) { const a = terraza(204), b = hPlaza(...sur(ESCP.u1, 4.4)); return a + (b - a) * (u - ESCP.u0) / (ESCP.u1 - ESCP.u0); }
  if (u > RAMP.u0 && u < RAMP.u1 && v > RAMP.v0 && v < RAMP.v1) return rampaSur(x, y); if (u > RAM2.u0 && u < RAM2.u1 && v > RAM2.v0 && v < RAM2.v1) { const a = terraza(204), b = hPlaza(...sur(RAM2.u1, 1.8)); return a + (b - a) * (u - RAM2.u0) / (RAM2.u1 - RAM2.u0); } return null; }
export function suelo(x, y) { const ps = pasoSur(x, y); if (ps !== null) return ps; if (x > GRA.x0 && x < GRA.x1 && y > GRA.y0 && y < GRA.y1 + .3) { const a = hPlaza(279, GRA.y0), b = H(279, GRA.y1 + .3); return a + (b - a) * Math.min(1, (y - GRA.y0) / (GRA.y1 - GRA.y0)); } const e = escalinata(x, y); if (e !== null) return e; if (x > 200 && x < 233 && y > -217 && y < -198 && dentro(TALUD, x, y)) return talud(x, y); return dentro(PLAZA, x, y) ? hPlaza(x, y) : H(x, y); }
// Ejes de vías (OSM) con ancho
export const VIAS = {
  concreto: [[[[284, -262], [283, -237], [288, -216], [290, -198], [289, -186], [285, -177], [277, -170], [263, -165.5], [244, -166.5], [230, -167]], 8.5], [[[290, -199.6], [262, -199.6], [240, -199], [226, -196], [221, -188], [222, -176], [229, -167]], 6], [[[224, -196], [212, -196.6], [190, -197], [172, -197.5]], 6]],
  adoquin: [[[[176, -198], [168, -199.5], [150, -190], [98, -164.5], [85, -155.5], [20, -115.5], [-45, -79.3], [-174, -4]], 7.4],
    [[[164, -157], [146, -144.5], [107, -135.5], [96, -123.5], [35, -85.5], [-28, -47]], 7],
    [[[188, -112], [164, -157], [150, -190]], 9], [[[128, -75], [96, -123], [85, -155]], 9], [[[65, -41], [35, -85], [20, -115]], 9],
    [[[-45, -79], [-28, -47], [-4, -3], [25, 45], [54, 94]], 10], [[[-4, -3], [65, -41], [128, -75], [188, -112]], 7], [[[188, -112], [210, -136], [226, -158], [231, -168]], 9], [[[164, -157], mundo(PAB[1], -21.5, 13.4), mundo(PAB[1], 19, 13.4), mundo(PAB[1], 28.6, 9.2), [225, -171]], 3],
    [[[-48, 153], [54, 94], [114, 60]], 9]],
};
// Calles: el perfil a lo largo se suaviza y la sección queda casi plana, como en los videos. Fuera del borde vuelve al terreno en 5 m.
const TRAZO = Object.values(VIAS).flat().map(([p, w]) => {
  const q = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let k = 0; k < n; k++) q.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } q.push(p[p.length - 1]);
  const s = q.map(a => H0(...a));
  const xs = q.map(a => a[0]), ys = q.map(a => a[1]), m = w / 2 + 6; return { q, s, h: w / 2, c: [Math.min(...xs) - m, Math.max(...xs) + m, Math.min(...ys) - m, Math.max(...ys) + m] };
});
function Hn(x, y) { // terreno con las calles ya asentadas
  const h = H0(x, y); let A = 0, B = 0, W = 0;
  for (const { q, s, h: a, c } of TRAZO) {
    if (x < c[0] || x > c[1] || y < c[2] || y > c[3]) continue; let m = 1e9, z = 0;
    for (let i = 0; i < q.length - 1; i++) { const p = q[i], r = q[i + 1], u = r[0] - p[0], v = r[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * u + (y - p[1]) * v) / (u * u + v * v))), d = Math.hypot(x - p[0] - u * t, y - p[1] - v * t); if (d < m) { m = d; z = s[i] + (s[i + 1] - s[i]) * t; } }
    const w = 1 - S(a + .2, a + 5, m); if (w > 0) { A += w * w * z; B += w * w; W = Math.max(W, w); }
  }
  if (!W) return h; let d = 1e9; for (const p of PAB) { const [u, v] = local(p, x, y); d = Math.min(d, Math.hypot(Math.max(0, Math.abs(u) - 28), Math.max(0, Math.abs(v) - 11.5))); }
  return h + (A / B - h) * W * S(0, 3.5, d);
}
// los perfiles se suavizan juntos, para que las calles coincidan en los cruces y con las plataformas de los edificios
for (let n = 0; n < 4; n++) { const Z = TRAZO.map(v => v.q.map(a => Hn(...a))); TRAZO.forEach((v, j) => { const z = Z[j]; v.s = z.map((_, i) => { let A = 0, B = 0; for (let k = -8; k <= 8; k++) { const N = z.length - 1, j = i + k, e = j < 0 ? 2 * z[0] - z[Math.min(N, -j)] : j > N ? 2 * z[N] - z[Math.max(0, 2 * N - j)] : z[j]; const g = Math.exp(-k * k / 18); A += e * g; B += g; } return A / B; }); }); }
// Terraza de la casa baja: queda 1,4 m sobre la senda del Edificio 2, con un talud sembrado en medio, y se pierde hacia el portón posterior.
export const terraza = x => -3.1 + .045 * (x - 190);
export function H(x, y) {
  const h = Hn(x, y); if (x < 156 || x > 222 || y > -199.6 || y < -240) return h; const [u, v] = enSur(x, y), d = ySur(x) - y;
  if (u > 6.2 && v > 6.5) { if (u > 9.3) return h; const z = v > RAMP.v1 ? Hn(209.6, -199.8) : rampaSur(x, y); return z - .06; }
  if (d <= 0 || u > 9.3 && v > 2.6) return h; const f = Math.min(1, d / 2.9), e = f * .5 + f * f * (3 - 2 * f) * .5, k = S(159, 174, x) * (1 - S(18, 23, u)) * (1 - S(8.4, 15, -v)); const p0 = Hn(x, ySur(x) + .4); let z = p0 + (h + (terraza(x) - h) * k - p0) * e;
  if (x > ESCS.x0 - .05 && x < ESCS.x1 + .05 && y > ESCS.y0 - .1) z -= .3; return h + (z - h) * S(156, 163, x);
}
export const V3 = (x, y, h) => [x, h, -y];
