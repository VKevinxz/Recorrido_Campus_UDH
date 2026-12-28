// Niveles de calidad: definen texturas, geometría y efectos. "auto" elige según GPU, memoria y tipo de equipo.
export const NIV = {
  ultra: { tex: 1024, mascara: 4096, anis: 16, paso: 2, celda: 28, casas: 900, hoja: 512, follaje: 1, briznas: 22, sombra: 8192, area: 130, ao: 'High', aoMedia: false, msaa: 4, dpr: [.6, 2], cielo: 4096, interior: true, lejos: 1, arboles: 8500, pcss: true, vol: 40, reflejo: 256, fino: true, hondo: true },
  alta: { tex: 1024, mascara: 4096, anis: 8, paso: 2, celda: 34, casas: 800, hoja: 512, follaje: .85, briznas: 12, sombra: 4096, area: 100, ao: 'Medium', aoMedia: true, msaa: 4, dpr: [.55, 1.5], cielo: 4096, interior: true, lejos: 1, arboles: 5500, vol: 22, reflejo: 128, fino: true },
  media: { tex: 512, mascara: 4096, anis: 4, paso: 2.5, celda: 46, casas: 500, hoja: 256, follaje: .55, briznas: 3, sombra: 2048, area: 70, ao: 'Performance', aoMedia: true, msaa: 0, dpr: [.55, 1.25], cielo: 2048, interior: true, lejos: .7, arboles: 2600, oct: 3 },
  baja: { tex: 512, mascara: 2048, anis: 2, paso: 4, celda: 70, casas: 260, hoja: 256, follaje: .32, briznas: 0, sombra: 2048, area: 60, ao: null, msaa: 0, dpr: [.6, 1.5], cielo: 2048, interior: false, lejos: .45, arboles: 1300, oct: 2 },
};
export const movil = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900;
export let tarjeta = ''; export const integrada = () => !movil && /Intel.*(UHD|HD Graphics|Iris)|Radeon\(TM\) Graphics|Radeon Graphics|Vega \d+ Graphics/i.test(tarjeta);
export function elegir() {
  let gpu = ''; try { const c = document.createElement('canvas').getContext('webgl2'), e = c.getExtension('WEBGL_debug_renderer_info'); gpu = e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : c.getParameter(c.RENDERER); c.getExtension('WEBGL_lose_context')?.loseContext(); } catch { }
  tarjeta = gpu; const p = new URLSearchParams(location.search).get('calidad'); let g = null; try { g = localStorage.getItem('udh-calidad'); } catch { } const f = p || g; if (f && NIV[f]) return [f, false];
  if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) return ['baja', true]; if (movil) return [/Apple|Adreno \(TM\) [78]|Mali-G[67]\d\d|Immortalis/i.test(gpu) && (navigator.deviceMemory || 8) >= 6 ? 'media' : 'baja', true];
  if (/RTX|RX [67]\d{3}|RX 9|Radeon Pro W|Apple M\d+ (Pro|Max|Ultra)|Quadro RTX|Arc.*[AB][57]/i.test(gpu)) return ['ultra', true]; if (/GTX 1[06]|GTX 9[78]|Apple M|RX [45]\d\d|Radeon Pro|Quadro/i.test(gpu)) return ['alta', true]; return ['media', true];
}
