// Entrada liviana: pinta la portada al instante y luego descarga el motor 3D.
import './estilo.css'; import './ds/tema.js'; import { pintaIconos } from './ds/iconos.js'; import { il } from './ds/ilustraciones.js'; import { falla } from './carga.js';
document.body.classList.add('inicio'); pintaIconos(); document.querySelectorAll('img[data-il]').forEach(e => { e.src = il(e.dataset.il); });

if (!window.WebGL2RenderingContext) falla('webgl');
else import('./main.js').catch(e => { console.error(e); falla(/import|fetch|module/i.test(e.message) ? 'conexion' : 'armado'); });
