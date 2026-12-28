// Placas redondas de los corredores: número del ambiente en la mitad de arriba y número del edificio en la de abajo. Una sola textura para todas.
import * as T from 'three'; import { rebote } from './luz.js';
const NC = 8, NF = 7, W = 128, H = 64; let mat = null;
const pos = n => n.length === 1 ? [+n - 1, 6] : [+n[2] - 1, +n[0] - 1];
export const celda = n => { const [c, f] = pos(n); return [c / NC, 1 - (f + 1) / NF, (c + 1) / NC, 1 - f / NF]; };
export function placas() {
  if (mat) return mat; const c = document.createElement('canvas'); c.width = NC * W; c.height = NF * H; const g = c.getContext('2d'); g.fillStyle = '#dfe0ea'; g.fillRect(0, 0, c.width, c.height); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = '#1b2230'; g.lineWidth = 5;
  const pinta = (n, arriba) => { const [i, f] = pos(n), x = i * W + W / 2, y = f * H + (arriba ? H : 0); g.save(); g.beginPath(); g.rect(i * W, f * H, W, H); g.clip(); g.beginPath(); g.arc(x, y, 57, 0, 7); g.stroke(); g.font = '800 50px Rokkitt, Georgia, serif'; g.fillText(n, x, y + (arriba ? -16 : 24)); g.restore(); };
  for (let k = 1; k <= 6; k++) for (let i = 1; i <= NC; i++) pinta(`${k}0${i}`, true); for (let i = 1; i <= 7; i++) pinta(String(i), false);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; mat = new T.MeshStandardMaterial({ map: t, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }); mat.userData.sinSombra = true; rebote(mat, true); return mat;
}
