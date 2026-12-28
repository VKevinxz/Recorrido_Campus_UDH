// Constructor de geometría por material: acumula caras y las funde en una sola malla.
import * as T from 'three';
export class Geo {
  static aristas = false; // si está activo, cada cara guarda la distancia a sus aristas salientes para redondearlas y gastarlas
  constructor() { this.m = new Map(); this.T = null; this.Q = []; }
  // dibuja en un marco local: origen (x,y,h) y giro en grados
  en(x, y, h, ang, f, esc = 1) { const a = this.T, m = new T.Matrix4().compose(new T.Vector3(x, h, -y), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ang * Math.PI / 180), new T.Vector3(esc, esc, esc)); this.T = a ? a.clone().multiply(m) : m; f(this); this.T = a; return this; }
  malla(mat, bg, m) { const g = this.b(mat), k = g.p.length / 3; let b = bg.index ? bg : bg; b = b.clone(); if (m) b.applyMatrix4(m); if (this.T) b.applyMatrix4(this.T); const c = b.attributes, n = c.position.count; for (let i = 0; i < n * 3; i++) { g.p.push(c.position.array[i]); g.n.push(c.normal.array[i]); } for (let i = 0; i < n * 2; i++) g.t.push(c.uv ? c.uv.array[i] : 0); if (b.index) for (const i of b.index.array) g.i.push(k + i); else for (let i = 0; i < n; i++) g.i.push(k + i); return this; }
  b(mat) { let g = this.m.get(mat); if (!g) this.m.set(mat, g = { p: [], n: [], t: [], i: [] }); return g; }
  // cara a,b,c,d antihoraria vista desde afuera; uv en metros o normalizada
  q(mat, a, b, c, d, uv) {
    if (this.T) { const e = this.T.elements, w = v => [e[0] * v[0] + e[4] * v[1] + e[8] * v[2] + e[12], e[1] * v[0] + e[5] * v[1] + e[9] * v[2] + e[13], e[2] * v[0] + e[6] * v[1] + e[10] * v[2] + e[14]]; const c0 = c === d; a = w(a); b = w(b); c = w(c); d = c0 ? c : w(d); }
    const g = this.b(mat), k = g.p.length / 3; const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    g.p.push(...a, ...b, ...c, ...d); for (let i = 0; i < 4; i++) g.n.push(nx, ny, nz);
    if (uv === 1) g.t.push(0, 0, 1, 0, 1, 1, 0, 1);
    else if (uv) g.t.push(...uv);
    else if (Math.abs(ny) > .5) g.t.push(a[0], -a[2], b[0], -b[2], c[0], -c[2], d[0], -d[2]);
    else { const w = Math.hypot(ux, uy, uz), h = Math.hypot(vx, vy, vz), o = (a[0] + a[2]) * .37; g.t.push(o, a[1], o + w, a[1], o + w, a[1] + h, o, a[1] + h); }
    g.i.push(k, k + 1, k + 2, k, k + 2, k + 3); if (Geo.aristas && c !== d && !this.mudo) this.Q.push([mat, k, [a, b, c, d], [nx, ny, nz]]);
  }
  // arista saliente = dos caras que comparten los mismos extremos y forman esquina hacia afuera
  marca() {
    const E = new Map(), cl = v => `${Math.round(v[0] * 500)},${Math.round(v[1] * 500)},${Math.round(v[2] * 500)}`, res = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], pt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const lados = []; for (const [mat, k, V, n] of this.Q) { const c = V.reduce((s, v) => [s[0] + v[0] / 4, s[1] + v[1] / 4, s[2] + v[2] / 4], [0, 0, 0]); for (let i = 0; i < 4; i++) { const p = V[i], q = V[(i + 1) % 4], A = cl(p), B = cl(q); if (A === B) continue; const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], o = res(m, c), l = Math.hypot(...o) || 1, L = { mat, k, i, n, o: o.map(v => v / l) }, K = A < B ? A + '|' + B : B + '|' + A; E.has(K) ? E.get(K).push(L) : E.set(K, [L]); lados.push([L, K]); } }
    const viva = new Set(); for (const [L, K] of lados) if (E.get(K).some(M => M !== L && pt(L.o, M.n) > .3 && pt(M.o, L.n) > .3)) viva.add(L); for (const g of this.m.values()) g.e = new Float32Array(g.p.length / 3 * 4);
    for (const L of viva) { const g = this.m.get(L.mat), V = [0, 1, 2, 3].map(j => [g.p[(L.k + j) * 3], g.p[(L.k + j) * 3 + 1], g.p[(L.k + j) * 3 + 2]]), w = (Math.hypot(...res(V[1], V[0])) + Math.hypot(...res(V[2], V[3]))) / 2, h = (Math.hypot(...res(V[3], V[0])) + Math.hypot(...res(V[2], V[1]))) / 2, D = [[0, 0, h, h], [w, 0, 0, w], [h, h, 0, 0], [0, w, w, 0]][L.i]; for (let j = 0; j < 4; j++) g.e[(L.k + j) * 4 + L.i] = -(D[j] + 1); }
    return viva.size;
  }
  tri(mat, a, b, c) { this.q(mat, a, b, c, c); }
  caja(mat, x0, y0, z0, x1, y1, z1, sin = '') {
    const s = c => !sin.includes(c);
    if (s('s')) this.q(mat, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    if (s('n')) this.q(mat, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    if (s('e')) this.q(mat, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
    if (s('o')) this.q(mat, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    if (s('a')) this.q(mat, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (s('b')) this.q(mat, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  }
  // barra entre dos puntos (sección cuadrada o cilíndrica)
  barra(mat, a, b, r = .03, lados = 6, r2 = r) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A).normalize(), h = Math.abs(d.y) > .95 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), x = h.cross(d).normalize(), y = d.clone().cross(x);
    const P = (c, i, r) => { const an = (i + .5) / lados * Math.PI * 2; return c.clone().addScaledVector(x, Math.cos(an) * r).addScaledVector(y, Math.sin(an) * r).toArray(); };
    for (let i = 0; i < lados; i++) this.q(mat, P(A, i, r), P(A, i + 1, r), P(B, i + 1, r2), P(B, i, r2));
    if (r >= .02) for (let i = 1; i < lados - 1; i++) { this.tri(mat, P(A, 0, r), P(A, i + 1, r), P(A, i, r)); this.tri(mat, P(B, 0, r2), P(B, i, r2), P(B, i + 1, r2)); } // tapas: sin ellas el tubo se ve hueco
  }
  cil(mat, x, y0, z, r0, r1, y1, n = 16, tapa = true) {
    const P = (i, r, y) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * r, y, z - Math.sin(a) * r]; };
    for (let i = 0; i < n; i++) { this.q(mat, P(i, r0, y0), P(i + 1, r0, y0), P(i + 1, r1, y1), P(i, r1, y1)); if (tapa) this.tri(mat, [x, y1, z], P(i, r1, y1), P(i + 1, r1, y1)); }
  }
  mallas(grupo, { sombra = true, recibe = true } = {}) {
    if (Geo.aristas) this.marca();
    for (const [mat, g] of this.m) {
      const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(g.p, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(g.n, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(g.t, 2)); b.setIndex(g.i); if (g.e && mat.userData.bisel) b.setAttribute('aE', new T.Float32BufferAttribute(g.e, 4));
      const m = new T.Mesh(b, mat); m.castShadow = sombra && !mat.userData.sinSombra; m.receiveShadow = recibe; grupo.add(m);
    }
    return grupo;
  }
}
export function azar(s = 1) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
