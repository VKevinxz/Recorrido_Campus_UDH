// Ilustraciones generadas con Codex en el estilo de copiloto. Las instrucciones usadas están en «Design system.md».
const M = import.meta.glob('../assets/il/*.webp', { eager: true, query: '?url', import: 'default' });
export const il = n => M[`../assets/il/${n}.webp`]; export const TODAS = Object.keys(M).map(k => k.match(/([^/]+)\.webp$/)[1]);
// El escudo se pone desde aquí para que también quede incrustado en la versión de un solo archivo.
import escudo from '../assets/marca/escudo.webp?url';
document.querySelectorAll('img[data-escudo]').forEach(e => { e.src = escudo; }); { const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/webp'; l.href = escudo; document.head.append(l); }
