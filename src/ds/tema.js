// Tema claro u oscuro. Sin elección guardada sigue al sistema, igual que copiloto. Avisa con el evento «udh-tema» a lo que se dibuja en canvas.
const sis = matchMedia('(prefers-color-scheme: dark)'); let elegido = null; try { elegido = localStorage.getItem('udh-tema'); } catch { }
export const oscuro = () => (elegido || (sis.matches ? 'oscuro' : 'claro')) === 'oscuro';
const aplica = () => { document.documentElement.dataset.tema = oscuro() ? 'oscuro' : 'claro'; document.querySelector('meta[name=theme-color]')?.setAttribute('content', oscuro() ? '#1f2937' : '#ffffff'); dispatchEvent(new Event('udh-tema')); };
export const alterna = () => { elegido = oscuro() ? 'claro' : 'oscuro'; try { localStorage.setItem('udh-tema', elegido); } catch { } aplica(); };
export const token = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
sis.addEventListener('change', () => elegido || aplica()); aplica();
