// Distribución de ambientes por edificio y piso.
// Base: plano de evacuación del 5.º nivel del Edificio 2 (foto), letreros de los videos y documentos de la UDH. Lo demás está marcado como supuesto.
// Para corregir un ambiente basta con editar su línea en DATOS: [lugar, tipo, nombre, certeza, fuente, detalle].
import { TIPOS, CERTEZA } from './ds/tipos.js'; export { TIPOS, CERTEZA };
import { PAB } from './plan.js'; import { contorno, HP, COR, XE, XP, OES } from './pabellon.js';
export const FUENTES = {
  plano: ['Plano de evacuación del 5.º nivel, Edificio 2'], cuadro: ['Cuadro de evacuación del 4.º piso visible en el video, poco nítido'], video: ['Letrero visible en el video, diciembre de 2026'],
  simulacro: ['Informe de simulacro UDH, 31 de mayo de 2023', 'https://bienestar.udh.edu.pe/docs/INFORME_SIMULACRO_31_DE_MAYO_2023.pdf'], bienestar: ['Servicios sociales, deportivos y culturales, UDH', 'http://udh.edu.pe/transparencia/serviciossocialdeportivocultural.aspx'],
  talleres: ['Talleres universitarios 2023-2, UDH', 'https://bienestar.udh.edu.pe/talleres.php'], tesis: ['Tesis de Arquitectura UDH, 2023', 'https://repositorio.udh.edu.pe/server/api/core/bitstreams/80446ef8-2d6a-4e78-abf0-21f0b3caf315/content'],
  sistemas: ['Página de Facebook de Ingeniería de Sistemas UDH', 'https://www.facebook.com/UDHPAISI/'], acta: ['Acta de la Facultad de Ciencias Empresariales, 2020', 'http://www.udh.edu.pe/doc/2020/actas/CSFEmp09032020.pdf'], directorio: ['Directorio PlanetaPerú, puede estar desactualizado', 'https://www.planetaperu.pe/udh-la-esperanza-F170BC30F1ED0'],
};
const SUP = 'Nombre y ubicación supuestos a partir de los programas del edificio.';
// lugares: S1 a S4 al sur (de este a oeste), N1 a N3 al norte (de oeste a este), W junto a los baños. "S34" une dos aulas; "S4a/S4b" divide una.
const DATOS = {
  1: { t: 'Enfermería y Educación', d: 'Programas de Enfermería y de Educación Básica: Inicial y Primaria. Bienestar Universitario atiende en el primer piso.', f: 'simulacro', c: 'c', p: {
    1: ['Bienestar y coordinaciones', ['S1', 'oficina', 'Bienestar Universitario', 'c', 'bienestar', 'También es el enlace de la Defensoría Universitaria en La Esperanza.'], ['S2', 'oficina', 'Programa de Educación Básica: Inicial y Primaria', 'r', 'video', 'El rótulo está en la fachada este. La oficina exacta es supuesta.'], ['S3', 'oficina', 'Coordinación de Enfermería', 's'], ['N1', 'salud', 'Centro Asistencial de Salud y consultorio psicológico', 'c', 'bienestar']],
    2: ['Enfermería: prácticas', ['S1', 'salud', 'Simulación de Enfermería', 's'], ['S2', 'lab', 'Laboratorio de procedimientos', 's']],
    3: ['Enfermería: aulas', ['N1', 'oficina', 'Sala de docentes', 's']],
    4: ['Educación Inicial y Primaria', ['S1', 'taller', 'Taller de material didáctico', 's'], ['S2', 'taller', 'Taller de psicomotricidad', 's']],
    5: ['Educación y talleres', ['N3', 'taller', 'Artesanía y Manualidades', 'c', 'talleres']] } },
  2: { t: 'Ingeniería y Arquitectura', d: 'Programas de Ingeniería Civil, Ambiental, de Sistemas e Informática, y Arquitectura.', f: 'simulacro', c: 'c', p: {
    1: ['Facultad de Ingeniería', ['S1', 'oficina', 'Coordinación de Ingeniería Civil', 's'], ['S2', 'oficina', 'Coordinación de Ingeniería Ambiental', 's'], ['S3', 'lab', 'Suelos y concreto', 's'], ['S4', 'lab', 'Topografía', 's'], ['N1', 'oficina', 'Decanato de Ingeniería', 's']],
    2: ['Laboratorios de ciencias', ['S1', 'lab', 'Laboratorio de Física', 'c', 'video', 'El letrero sobre la puerta se lee con poca nitidez.'], ['S2', 'lab', 'Laboratorio de Química', 's'], ['S3', 'lab', 'Calidad ambiental', 's']],
    3: ['Electrónica y cómputo', ['S1', 'lab', 'Laboratorio de Electrónica', 'c', 'video'], ['S2', 'lab', 'Centro de cómputo', 's']],
    4: ['Ingeniería de Sistemas', ['S1', 'lab', 'Laboratorio de cómputo 1', 's'], ['S2', 'lab', 'Laboratorio de cómputo 2', 's'], ['S3', 'aula', '', 's'], ['S4a', 'oficina', 'Coordinación de Ingeniería de Sistemas', 'r', 'sistemas', 'El programa publica su ubicación en el cuarto piso. La oficina exacta es supuesta.'], ['S4b', 'oficina', 'Sala de docentes', 's', 'cuadro', 'El cuadro muestra aquí un ambiente dividido en dos. El uso es supuesto.'], ['WW', 'oficina', 'Soporte y servidores', 's', 'cuadro', 'En este piso el bloque de baños aparece como un solo ambiente. El uso es supuesto.']],
    5: ['Arquitectura', ['S1', 'aula', '', 'c', 'plano'], ['S2', 'aula', '', 'c', 'plano'], ['S34', 'aula', '', 'c', 'plano', 'Aula doble con cuatro puertas.'], ['N1', 'taller', 'Taller de Arquitectura IV', 'c', 'plano', 'El número del taller se lee con poca nitidez en la foto.'], ['N23', 'taller', 'Taller de Arquitectura V', 'c', 'plano'], ['W', 'serv', 'Depósito', 'c', 'plano'], ['WC', 'serv', 'Servicios higiénicos', 'c', 'plano']] } },
  3: { t: 'Psicología y Obstetricia', d: 'Programas de Psicología y de Obstetricia.', f: 'simulacro', c: 'c', p: {
    1: ['Coordinaciones', ['S1', 'oficina', 'Coordinación de Psicología', 's'], ['S2', 'oficina', 'Coordinación de Obstetricia', 's'], ['S3', 'salud', 'Consultorio de práctica psicológica', 's']],
    2: ['Psicología', ['S1', 'lab', 'Cámara Gesell', 's'], ['S2', 'lab', 'Laboratorio de psicometría', 's']],
    3: ['Psicología y Pastoral', ['S1', 'comun', 'Pastoral y Espiritualidad Universitaria', 'c', 'bienestar', 'Aforo publicado: 36 personas.']],
    4: ['Obstetricia', ['S1', 'salud', 'Simulación obstétrica', 's'], ['S2', 'salud', 'Sala de psicoprofilaxis', 's']],
    5: ['Aulas comunes'] } },
  4: { t: 'Derecho, biblioteca y talleres', d: 'Programa de Derecho y Ciencias Políticas. La biblioteca está en el semisótano y los talleres culturales en los pisos 5 y 6.', f: 'simulacro', c: 'c', p: {
    0: ['Biblioteca', ['S34', 'comun', 'Biblioteca', 'c', 'tesis', 'La tesis la ubica en el sótano, con 75 lugares e iluminación de ventanas altas. Su posición dentro del piso es supuesta.']],
    1: ['Derecho: coordinación', ['S1', 'oficina', 'Coordinación de Derecho', 's'], ['S2', 'oficina', 'Consultorio jurídico', 's']],
    2: ['Derecho: prácticas', ['S1', 'comun', 'Sala de audiencias simuladas', 's']], 3: ['Derecho: aulas'], 4: ['Derecho: aulas', ['N1', 'oficina', 'Sala de docentes', 's']],
    5: ['Aulas y música', ['N3', 'comun', 'Música y Canto', 'c', 'bienestar', 'Aforo publicado: 11 personas.']],
    6: ['Talleres culturales y deportivos', ['S1', 'taller', 'Dibujo y Pintura 1', 'c', 'bienestar', 'Aforo publicado: 11 personas.'], ['S2', 'comun', 'Tenis de Mesa', 'c', 'bienestar', 'Aforo publicado: 36 personas.'], ['S3', 'taller', 'Manualidades', 'c', 'bienestar', 'Aforo publicado: 36 personas.'], ['S4', 'comun', 'Karate y Teatro', 'c', 'bienestar', 'Aforo publicado: 41 personas.'], ['N1', 'comun', 'Ajedrez', 'c', 'bienestar', 'Aforo publicado: 11 personas.'], ['N3', 'taller', 'Dibujo y Pintura 2', 'c', 'bienestar', 'Aforo publicado: 11 personas.']] } },
  5: { t: 'Ciencias Empresariales', d: 'Programas de Administración de Empresas, Contabilidad y Finanzas, Marketing y Negocios Internacionales, y Turismo y Hotelería.', f: 'simulacro', c: 'c', p: {
    0: ['Semisótano'],
    1: ['Administración de Empresas', ['S1', 'oficina', 'Coordinación de Administración', 's']],
    2: ['Decanato, Contabilidad y Posgrado', ['S1', 'oficina', 'Decanato de Ciencias Empresariales', 'r', 'acta', 'El acta lo ubica en el segundo piso. La oficina exacta es supuesta.'], ['S2', 'oficina', 'Contabilidad y Finanzas', 'r', 'directorio', 'El directorio la ubica en el segundo piso. La oficina exacta es supuesta.'], ['N3', 'oficina', 'Escuela de Posgrado', 'r', 'directorio', 'El directorio la ubica en el segundo piso. La oficina exacta es supuesta.']],
    3: ['Marketing y Negocios', ['S1', 'oficina', 'Coordinación de Marketing', 's'], ['S2', 'lab', 'Laboratorio de cómputo', 's']],
    4: ['Contabilidad: aulas', ['S1', 'lab', 'Laboratorio contable', 's']],
    5: ['Turismo y Hotelería', ['S1', 'oficina', 'Coordinación de Turismo y Hotelería', 's'], ['S3', 'taller', 'Taller de cocina', 's'], ['S4', 'taller', 'Taller de bar y restaurante', 's']], 6: ['Aulas comunes'] } },
  6: { t: 'Odontología (supuesto)', d: 'No encontré ningún documento que diga qué funciona aquí. Se propone Odontología porque es el único programa sin edificio en la lista de 2023.', c: 's', p: {
    1: ['Clínica', ['S1', 'oficina', 'Coordinación de Odontología', 's'], ['S2', 'oficina', 'Admisión e historias clínicas', 's'], ['S34', 'salud', 'Clínica Estomatológica', 's'], ['N1', 'salud', 'Rayos X y esterilización', 's']],
    2: ['Clínica y laboratorios', ['S12', 'salud', 'Clínica de pregrado', 's'], ['S3', 'lab', 'Laboratorio de prótesis', 's'], ['S4', 'lab', 'Laboratorio preclínico', 's']],
    3: ['Odontología: aulas', ['N1', 'oficina', 'Sala de docentes', 's']], 4: ['Aulas comunes'], 5: ['Aulas comunes'], 6: ['Aulas comunes'] } },
  7: { t: 'Laboratorios de Salud (supuesto)', d: 'El video muestra el primer piso, pero ningún letrero ni documento dice qué facultad funciona aquí. El uso de los pisos es una propuesta.', c: 's', p: {
    1: ['Aulas y atención', ['S1', 'oficina', 'Coordinación', 's'], ['S4', 'aula', '', 's', 'video', 'El número 104-7 sí se ve en el video. Que sea un aula es supuesto.'], ['WC', 'serv', 'Servicios higiénicos', 'c', 'video']],
    2: ['Laboratorios básicos', ['S1', 'lab', 'Bioquímica', 's'], ['S2', 'lab', 'Biología y Embriología', 's'], ['S3', 'lab', 'Biotecnología', 's']],
    3: ['Genética y Anatomía', ['S1', 'lab', 'Genética y Biología Molecular', 's', '', 'La UDH inauguró este laboratorio, pero no encontré en qué edificio está.'], ['S3', 'salud', 'Anatomía', 's']], 4: ['Aulas comunes'], 5: ['Aulas comunes'], 6: ['Aulas comunes'] } },
};
// ---------- geometría de cada lugar, sobre el contorno real de la fachada
const corta = (pl, a, b) => { const o = []; const s = pl[0][0] > pl[pl.length - 1][0] ? [...pl].reverse() : pl; for (let i = 0; i < s.length - 1; i++) { const [p, q] = [s[i], s[i + 1]], x0 = Math.max(p[0], a), x1 = Math.min(q[0], b); if (x1 - x0 < .01) continue; for (const x of [x0, x1]) { const v = p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]), u = o[o.length - 1]; if (!u || Math.hypot(u[0] - x, u[1] - v) > .02) o.push([x, v]); } } return o; };
const PAS = [-10.9, -8.3], VW = 5.7;
export function lugar(p, s) {
  const { S1, S2, N1, rA, rB } = contorno(p), m1 = p.aletas ? -10.6 : -9.3, m2 = p.aletas ? 13.1 : 15.5; const sur = (pl, a, b) => ({ q: [[a, -COR], ...corta(pl, a, b), [b, -COR]], a, b, z: -1 }), nor = (a, b) => ({ q: [[a, COR], ...corta(N1, a, b), [b, COR]], a, b, z: 1 });
  switch (s) {
    case 'S1': return sur(S2, m2, XE); case 'S2': return sur(S2, rB, m2); case 'S12': return sur(S2, rB, XE); case 'S3': return sur(S1, m1, rA); case 'S4': return sur(S1, -19.5, m1); case 'S34': return sur(S1, -19.5, rA);
    case 'S4a': return { q: [[-19.5, -COR], [-19.5, -5.4], [m1, -5.4], [m1, -COR]], a: -19.5, b: m1, z: -1, h: 5.4 }; case 'S4b': return { ...sur(S1, -19.5, m1), q: [[-19.5, -5.4], ...corta(S1, -19.5, m1), [m1, -5.4]], i: 5.4 };
    case 'N1': return nor(-8.3, .3); case 'N2': return nor(.3, 8.9); case 'N3': return nor(8.9, 16); case 'N12': return nor(-8.3, 8.9); case 'N23': return nor(.3, 16);
    case 'W': return { q: [[XP, COR], [XP, VW], [PAS[0], VW], [PAS[0], COR]], a: XP, b: PAS[0], z: 1, h: VW, e: true }; case 'WC': return { q: [[XP, VW], OES[2], OES[1], OES[0], ...corta(N1, OES[0][0], PAS[0]).slice(1), [PAS[0], VW]], a: XP, b: PAS[0], z: 1, i: VW, e: true };
    case 'WW': return { q: [[XP, COR], OES[2], OES[1], OES[0], ...corta(N1, OES[0][0], PAS[0]).slice(1), [PAS[0], COR]], a: XP, b: PAS[0], z: 1, e: true };
  }
}
export const PASO = PAS;
const cache = new Map();
export function piso(id, k) { // k = -1 semisótano, 0 = primer piso
  const cl = id + ':' + k; if (cache.has(cl)) return cache.get(cl); const p = PAB[id - 1], D = DATOS[id], [t, ...L] = D.p[k + 1] || ['Aulas']; const cubre = (s, x) => s === x || (x[0] === 'W' ? s === 'WW' : /^[SN]\d\d$/.test(s) ? s[0] === x[0] && s.slice(1).includes(x[1]) : s.slice(0, 2) === x); // «S34» cubre S3 y S4; «S4a» cubre parte de S4
  const orden = []; for (const x of ['S1', 'S2', 'S3', 'S4', 'N1', 'N2', 'N3', 'W', 'WC']) { const h = L.filter(a => cubre(a[0], x)); if (h.length) { for (const a of h) if (!orden.includes(a)) orden.push(a); } else orden.push(x === 'WC' ? [x, 'serv', 'Servicios higiénicos', 's', '', 'Se repite la posición de los baños del plano del Edificio 2.'] : x === 'W' ? [x, 'serv', 'Depósito', 's', '', 'Se repite el depósito del plano del Edificio 2.'] : k < 0 ? [x, 'serv', 'Sin información', 's', '', 'No encontré datos de este ambiente.'] : [x, 'aula', '', 's']); }
  let n = 0; const A = orden.map(([s, tipo, nombre, c, f, d]) => { const num = s === 'WC' ? '' : k < 0 ? 'S-' + (++n) : String((k + 1) * 100 + ++n); return { s, tipo, num, nombre: nombre || 'Aula ' + num, c, f: f || '', d: d || (c === 's' ? tipo === 'aula' ? 'Aula supuesta. La numeración sigue el patrón del plano.' : SUP : ''), ...lugar(p, s) }; });
  for (const a of A) { let u = 0, v = 0, S = 0; a.q.forEach((x, i) => { const y = a.q[(i + 1) % a.q.length], k = x[0] * y[1] - y[0] * x[1]; S += k; u += (x[0] + y[0]) * k; v += (x[1] + y[1]) * k; }); a.o = [u / 3 / S, v / 3 / S]; a.m2 = Math.abs(S / 2); }
  const o = { id, k, t, A }; cache.set(cl, o); return o;
}
export const pisos = id => { const p = PAB[id - 1], o = []; for (let k = p.n - 1; k >= (DATOS[id].p[0] ? -1 : 0); k--) o.push(k); return o; };
export const edificio = id => DATOS[id];
export const nomPiso = k => k < 0 ? 'Semisótano' : ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto'][k] + ' piso';
export function busca(t) { const n = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), q = n(t).split(/\s+/).filter(Boolean), o = []; if (!q.length) return o; for (const p of PAB) for (const k of [...pisos(p.id)].reverse()) for (const a of piso(p.id, k).A) { if (a.s === 'WC' || (a.tipo === 'aula' && !/^\d/.test(t)) && !/aula/i.test(t)) continue; const x = n(`${a.num} ${a.nombre} ${TIPOS[a.tipo][0]}`); if (q.every(w => x.includes(w))) o.push({ id: p.id, k, a }); } const cz = { c: 0, r: 1, s: 2 }; return o.sort((a, b) => cz[a.a.c] - cz[b.a.c]); }
