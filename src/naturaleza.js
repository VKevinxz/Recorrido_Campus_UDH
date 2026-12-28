// Entorno natural: arboledas, matorral y prados en lugar del barrio. Devuelve [especie, x, y, escala].
import { plano, dentro, AFUERA } from './plan.js'; import { Hext, dRio, dem } from './entorno.js'; import { azar } from './geo.js'; import cl from './calles.json';
const hs = (x, y) => { const s = Math.sin(x * 91.7 + y * 253.3) * 43758.5453; return s - Math.floor(s); }, ns = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
export const VIA = 9; // vía que pasa frente al portón
const seg = (pl, x, y) => { let m = 1e9; for (let i = 0; i < pl.length - 1; i++) { const a = pl[i], b = pl[i + 1], u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v))); m = Math.min(m, Math.hypot(x - a[0] - u * t, y - a[1] - v * t)); } return m; };
export function naturaleza(q) {
  const o = [], r = azar(71), lim = plano.limite, borde = [...lim, lim[0]], via = cl.calles[VIA][1]; const grupo = (x, y) => ns(x / 46, y / 46) * .6 + ns(x / 17 + 7, y / 17) * .4;
  const vale = (x, y, d) => !dentro(lim, x, y) && !dentro(AFUERA, x, y) && dRio(x, y) > 31 && seg(via, x, y) > d + 4.4; 
  // anillo cercano: especies completas junto al cerco, livianas más allá
  const paso = 6.6 / Math.sqrt(q.lejos); for (let x = -420; x < 620; x += paso) for (let y = -560; y < 420; y += paso) { const X = x + (r() - .5) * paso * .9, Y = y + (r() - .5) * paso * .9; if (dentro(lim, X, Y)) continue; const d = seg(borde, X, Y); if (d < 4.5 || d > 330 || !vale(X, Y, 3)) continue; if (Math.hypot(X - 278, Y + 256) < 26) continue; const g = grupo(X, Y), k = r(); 
    if (g > .455 + d * .0002 ? k < .9 : k < .06) { const e = r(); o.push(d < 34 ? [e < .42 ? 'copa' : e < .56 ? 'casuarina' : e < .68 ? 'flor' : e < .78 ? 'palo' : 'arbusto', X, Y, .75 + r() * .55] : [e < .78 ? 'lejano' : 'alamo', X, Y, .75 + r() * .75]); } else if (k > .72) o.push(['mata', X, Y, .5 + r() * .9]); }
  // valle y laderas: más denso en quebradas y zonas bajas
  let n = 0; for (let i = 0; i < 90000 && n < q.arboles; i++) { const a = r() * 6.283, d = 330 + Math.pow(r(), .75) * 1900, x = 60 + Math.cos(a) * d, y = -60 + Math.sin(a) * d; if (!vale(x, y, 3)) continue; const e = dem(x, y), s = Math.hypot(dem(x + 30, y) - e, dem(x, y + 30) - e) / 30; if (s > .62) continue; const cv = (dem(x + 70, y) + dem(x - 70, y) + dem(x, y + 70) + dem(x, y - 70) - 4 * e) / 40; const p = grupo(x * .5, y * .5) * 2.6 - 1.05 + cv * .22 - s * .35 - Math.max(0, e - 60) * .0009; if (r() > p) continue; n++; o.push([r() < .82 ? 'lejano' : s < .3 ? 'alamo' : 'mata', x, y, .75 + r() * .9]); if (r() < .35) o.push(['mata', x + 6 * r(), y + 6 * r(), .8 + r()]); }
  return o;
}
