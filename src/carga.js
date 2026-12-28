// Pantalla de carga: avance según el tiempo real de cada paso, maqueta que se arma por etapas, elección anticipada y fallos con salida.
import { icono } from './ds/iconos.js'; import { il } from './ds/ilustraciones.js';
const $ = i => document.getElementById(i), inicio = $('inicio'), ini = $('ini');

// Pasos en orden: nombre interno, milisegundos de referencia y etapa. Desde la segunda visita se usan los tiempos medidos en ese equipo.
const PASOS = [['descarga', 400, 0], ['Materiales', 1100, 0], ...[1, 2, 3, 4, 5, 6, 7].map(i => ['Edificio ' + i, 50, 1]), ['Pavimentos', 100, 2], ['Adoquines', 230, 2], ['Césped', 340, 2], ['Suelos', 260, 2], ['Relieve fino', 70, 2], ['Terreno', 60, 2], ['Montañas del Huallaga', 180, 3], ['Mobiliario', 140, 3], ['Árboles', 900, 3], ['Últimos detalles', 1700, 4]];
const ETAPAS = [ // texto junto a la barra, lámina de la maqueta y pie de la lámina
  ['Dibujando el plano', 1, 'La Esperanza, Huánuco'],
  ['Levantando los edificios', 2, 'Siete edificios de cinco y seis pisos'],
  ['Trazando calles y áreas verdes', 3, 'Los murales de las carreras, pintados en la calle'],
  ['Plantando árboles y cerros', 4, 'Al fondo, los cerros del valle del Huallaga'],
  ['Encendiendo la luz', 4, 'Al fondo, los cerros del valle del Huallaga'],
];
const NOMBRE = { tour: 'el recorrido guiado', pie: 'Caminar', aire: 'la vista aérea', edi: 'Edificios' };
let ms = PASOS.map(p => p[1]), clave = '', n = -1, t0 = 0, de = 0, a = 0, dura = 1, hecho = false, roto = false, elegido = null, previsto = 0; const medido = [];

// ---------- avance
const suma = (L, i) => L.slice(0, i).reduce((x, y) => x + y, 0);
const valor = () => de + (a - de) * Math.min(1, (performance.now() - t0) / dura);
const pintaNumero = () => { if (hecho || roto) return; const v = Math.min(99, Math.floor(valor() * 100)); $('cp').textContent = v + ' %'; $('cbarra').setAttribute('aria-valuenow', v); };
function lamina(k) { document.querySelectorAll('#maqueta img').forEach((e, i) => { e.classList.toggle('ve', i < k); }); }
function etapa(e) { const [t, k, pie] = ETAPAS[e]; if ($('cm').textContent !== t) $('cm').textContent = t; if ($('mp').textContent !== pie) $('mp').textContent = pie; lamina(k); }
// La barra es una transición de «transform»: la mueve la gráfica y sigue avanzando aunque el paso ocupe todo el procesador.
function empieza(i) {
  const ya = performance.now(); if (n >= 0) medido[n] = ya - t0; const antes = n < 0 ? 0 : valor(); n = i; t0 = ya;
  const total = suma(ms, ms.length), real = suma(medido, medido.length), ritmo = i > 1 ? Math.max(.25, Math.min(8, real / Math.max(1, suma(ms, i)))) : 1;
  de = Math.max(antes, suma(ms, i) / total); a = Math.max(de, suma(ms, i + 1) / total * .99); dura = Math.max(60, ms[i] * ritmo);
  const b = $('cb').style; b.transitionDuration = '0ms'; b.transform = `scaleX(${de})`; $('cb').getBoundingClientRect(); b.transitionDuration = dura + 'ms'; b.transform = `scaleX(${a})`; etapa(PASOS[i][2]); pintaNumero();
}
// se espera a que el navegador pinte antes de empezar el trabajo pesado; en una pestaña de fondo no hay cuadros y basta el tiempo
const pinta = () => new Promise(k => { const t = setTimeout(k, 60); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); k(); }, 0)); });
export async function paso(nombre) { const i = PASOS.findIndex(p => p[0] === nombre); if (i > n) empieza(i); await pinta(); }
export function nivel(q) { clave = 'udh-carga-' + q; try { const v = JSON.parse(localStorage.getItem(clave)); if (v?.length === PASOS.length && v.every(x => x >= 0 && x < 6e4)) ms = v.map(x => Math.max(10, x)); } catch { } }

// ---------- elegir antes de que termine: se recuerda y se entra solo
const guia = t => { $('elige').textContent = t; };
ini.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || hecho) return; e.stopPropagation(); const m = b.dataset.m || 'edi'; elegido = elegido === m ? null : m; ini.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', elegido === (x.dataset.m || 'edi'))); guia(elegido ? `Entrarás a ${NOMBRE[elegido]} apenas termine.` : 'Elige cómo empezar y entrarás apenas termine.'); }, true);
{ const u = new URLSearchParams(location.search), i = +u.get('edificio'), k = +u.get('piso'); let v = false; try { v = !!sessionStorage.getItem('udh-vuelve'); } catch { }
  previsto = v || (i >= 1 && i <= 7); if (previsto) { ini.hidden = true; guia(v ? 'Vas a volver a donde estabas.' : `Se abrirá el Edificio ${i}${k ? ', piso ' + k : ''}.`); } }

export function listo() {
  medido[n] = performance.now() - t0; hecho = true; clearTimeout(lento); clearInterval(reloj); try { if (medido.length === PASOS.length) localStorage.setItem(clave, JSON.stringify(PASOS.map((_, i) => Math.round(medido[i] || 0)))); } catch { }
  const b = $('cb').style; b.transitionDuration = '250ms'; b.transform = 'scaleX(1)'; $('cp').textContent = '100 %'; $('cbarra').setAttribute('aria-valuenow', 100); $('cm').textContent = 'Todo listo'; guia('Elige cómo empezar.'); $('tarda').hidden = true; inicio.classList.add('listo');
}
export function entra() { if (elegido) ini.querySelector(elegido === 'edi' ? '#iedi' : `[data-m=${elegido}]`).click(); ini.querySelectorAll('button').forEach(x => x.removeAttribute('aria-pressed')); ini.hidden = false; elegido = null; }

// ---------- fallos: qué pasó, qué hacer y un botón para hacerlo
const ligera = () => { const u = new URL(location.href); u.searchParams.set('calidad', 'baja'); return u.href; };
const FALLO = {
  conexion: ['carga-conexion', 'No se pudo descargar el campus', () => navigator.onLine === false ? 'Tu equipo no tiene conexión. Conéctate y vuelve a intentarlo.' : 'La descarga se interrumpió. Vuelve a intentarlo; si se repite, revisa tu conexión.', 'Reintentar'],
  webgl: ['carga-grafica', 'Este navegador no puede mostrar gráficos 3D', () => 'Abre esta página en Chrome, Edge, Firefox o Safari actualizados. Si ya usas uno de ellos, activa la aceleración por hardware en su configuración y reinícialo.', 'Volver a probar'],
  grafica: ['carga-grafica', 'La tarjeta gráfica se reinició', () => 'Suele pasar cuando otro programa la ocupa. Vuelve a cargar y seguirás donde estabas. Si se repite, usa la calidad ligera.', 'Volver a cargar', true],
  armado: ['carga-grafica', 'El campus no se terminó de armar', () => 'Tu equipo puede estar sin memoria libre. Cierra otras pestañas y vuelve a intentarlo, o usa la calidad ligera.', 'Reintentar', true],
};
export function falla(tipo) {
  if (roto) return; roto = true; hecho = false; clearTimeout(lento); clearInterval(reloj); const [img, t, d, b, opcion] = FALLO[tipo];
  $('fallo').innerHTML = `<img src="${il(img)}" alt="" width="132" height="132"><div><h2 tabindex="-1">${t}</h2><p>${d()}</p><div class="fila"><button class="boton boton--primario" data-r="1">${icono('rotate-cw')}${b}</button>${opcion ? '<button class="boton" data-r="2">Cargar en calidad ligera</button>' : ''}</div></div>`;
  $('fallo').onclick = e => { const r = e.target.closest('[data-r]')?.dataset.r; if (r === '1') location.reload(); if (r === '2') location.href = ligera(); };
  $('avance').hidden = ini.hidden = true; $('fallo').hidden = false; document.body.classList.add('inicio'); inicio.classList.remove('fuera', 'listo'); inicio.classList.add('roto'); inicio.inert = false; $('fallo').querySelector('h2').focus({ preventScroll: true });
}
const lento = setTimeout(() => { if (!hecho && !roto && !/calidad=baja/.test(location.search)) $('tarda').hidden = false; }, 25000), reloj = setInterval(pintaNumero, 200);
$('ligera').onclick = () => { location.href = ligera(); };
document.querySelectorAll('#maqueta img').forEach((e, i) => { e.fetchPriority = i ? 'low' : 'high'; e.src = il('maqueta-' + (i + 1)); });
empieza(0);
