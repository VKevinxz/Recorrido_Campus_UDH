# Evaluación de usabilidad con las 10 heurísticas de Nielsen

Fecha: 28 de diciembre de 2026. Se revisaron 9 estados de la interfaz en 1366×768 y 390×844, con clics reales, teclado y toque simulado. Es una evaluación experta de una sola persona: no reemplaza probar con estudiantes y personal.

Gravedad: 4 impide la tarea, 3 grave, 2 menor, 1 estética.

## Hallazgos

| # | Heurística | Problema | Grav. | Estado |
|---|---|---|---|---|
| 1 | Visibilidad del estado | Hacer clic en el plano sacaba del recorrido sin decirlo | 3 | Corregido: aviso y forma de volver |
| 2 | Visibilidad del estado | Comparar con foto cambiaba el entorno sin explicarlo | 2 | Corregido: aviso |
| 3 | Lenguaje del usuario | "Fluidez", "ms de gráfica por cuadro" y "Compilando sombreadores" a la vista de todos | 2 | Corregido: textos claros y datos técnicos plegados |
| 4 | Control y libertad | Cambiar la calidad recargaba y perdías tu lugar | 3 | Corregido: vuelves al mismo piso o minuto |
| 5 | Control y libertad | Escape cerraba todo a la vez y no servía en el buscador | 2 | Corregido: retrocede un paso |
| 6 | Control y libertad | El botón "Ver el Edificio" desaparecía a los 4,5 s | 2 | Corregido: 12 s, o Escape |
| 7 | Consistencia | "Volver" tenía tres nombres según la pantalla | 2 | Corregido: ruta Edificios / Edificio 4 / Sexto piso |
| 8 | Consistencia | Opciones no tenía botón Cerrar, los demás paneles sí | 2 | Corregido |
| 9 | Prevención de errores | Botones de 34 a 38 px en celular | 3 | Corregido: 44 px. Las etiquetas sobre el 3D siguen en 26 px; la lista ofrece lo mismo |
| 10 | Reconocer antes que recordar | Al volver a la lista se borraba la búsqueda | 2 | Corregido: se conserva |
| 11 | Flexibilidad y eficiencia | "pabellón 4" no daba resultados | 3 | Corregido: busca edificios, carreras y pisos |
| 12 | Flexibilidad y eficiencia | No se podía compartir un piso | 2 | Corregido: la dirección refleja edificio y piso |
| 13 | Flexibilidad y eficiencia | Con teclado se perdía el foco al abrir un piso | 3 | Corregido |
| 14 | Diseño minimalista | En laptop, el minimapa tapaba parte de Opciones y algunas aulas | 3 | Corregido |
| 15 | Diseño minimalista | Etiquetas de la vista aérea encimadas | 2 | Corregido: se prioriza a los edificios |
| 16 | Recuperación de errores | Una búsqueda sin resultados no orientaba en todos los casos | 1 | Corregido |
| 17 | Ayuda | La ayuda no se podía cerrar ni recuperar, y faltaba en Recorrido y Edificios | 3 | Corregido: botón Ayuda en los cuatro modos |

## Segunda ronda: con el design system

| # | Heurística | Problema | Grav. | Estado |
|---|---|---|---|---|
| 18 | Consistencia | 15 tamaños de letra y unos 24 colores sueltos | 2 | Corregido: 7 tamaños y colores con nombre |
| 19 | Consistencia | No se parecía a los otros sistemas de la universidad | 2 | Corregido: base visual de copiloto |
| 20 | Reconocer antes que recordar | Todo era texto, sin iconos | 2 | Corregido: icono y texto. Con menos de 1290 px de ancho las acciones secundarias quedan solo con icono |
| 21 | Reconocer antes que recordar | Desde el inicio no se podía ir a Edificios | 2 | Corregido: cuatro entradas |
| 22 | Diseño minimalista | En celular, cuatro botones flotantes tapaban la vista | 3 | Corregido: modos en una barra inferior y el resto en un menú |
| 23 | Diseño minimalista | Controles repartidos en tres esquinas | 2 | Corregido: una sola cabecera |
| 24 | Flexibilidad | Sin tema oscuro | 1 | Corregido: sigue al sistema y se puede cambiar |
| 25 | Prevención de errores | Los números del plano eran ilegibles | 2 | Corregido: círculos numerados |

Dos fallos aparecieron durante el propio rediseño y se corrigieron antes de publicar: la ayuda tapaba el menú de celular y sus botones no respondían, y «Paradas» se salía del panel en celular horizontal.

Medición automática en 1600×900 y 390×844 (claro) y 1366×768 (oscuro): ningún texto por debajo de 4,5:1.

## Tercera ronda: carga, salidas y atajos

Se volvieron a recorrer todos los estados y se midió la carga paso a paso, con y sin fallos.

| # | Heurística | Problema | Grav. | Estado |
|---|---|---|---|---|
| 26 | Visibilidad del estado | La barra marcaba 100 % entre los 3 y 5 s, y el campus aparecía entre 7 y 11 s después | 4 | Corregido: cada paso pesa lo que tarda, y desde la segunda visita usa los tiempos de ese equipo |
| 27 | Visibilidad del estado | La página se congelaba 4,8 s al final de la carga | 3 | Corregido: 0,8 s. La barra avanza aunque el equipo esté ocupado |
| 28 | Visibilidad del estado | En «Comparar» seguía marcado «Vista aérea» | 2 | Corregido: se marca «Comparar» |
| 29 | Lenguaje del usuario | «Relieve fino», «Suelos» o «Materiales» durante la carga | 2 | Corregido: cinco etapas en lenguaje común |
| 30 | Lenguaje del usuario | La portada decía «pabellones» y el resto «edificios» | 1 | Corregido. El buscador entiende ambas |
| 31 | Control y libertad | No se podía volver a la portada | 2 | Corregido: el escudo lleva al inicio |
| 32 | Control y libertad | Cerrar «Comparar» te sacaba del piso que mirabas | 3 | Corregido: vuelves al mismo piso y ambiente |
| 33 | Control y libertad | Salir del recorrido por el plano solo tenía un aviso | 2 | Corregido: botón «Volver al recorrido» |
| 34 | Control y libertad | Había que esperar la carga para elegir | 2 | Corregido: eliges antes y entras apenas termina |
| 35 | Prevención de errores | Recorrer la lista de calidad con el teclado recargaba la página en cada opción | 3 | Corregido: botón «Aplicar y volver a cargar» |
| 36 | Reconocer antes que recordar | El plano solo tenía números | 2 | Corregido con ratón: al pasar por encima dice qué es cada lugar |
| 37 | Reconocer antes que recordar | La barra del recorrido no decía a qué parada llevaba | 2 | Corregido: la nombra, también para lectores de pantalla |
| 38 | Flexibilidad y eficiencia | Solo había dos teclas: Espacio y Escape | 2 | Corregido: 1 a 4 modos, flechas para paradas y fotos, / para buscar, ? para la ayuda |
| 39 | Flexibilidad y eficiencia | El enlace a cada piso existía pero nadie lo sabía | 2 | Corregido: botón «Copiar enlace» |
| 40 | Diseño minimalista | Durante la carga, la tarjeta tenía un hueco vacío | 2 | Corregido: portada nueva |
| 41 | Diseño minimalista | El plano tapaba el Edificio 1 en la vista aérea y dos edificios en la lista | 2 | Corregido: nuevo encuadre |
| 46 | Diseño minimalista | En celular, la vista aérea dejaba tres edificios fuera de cuadro | 2 | Corregido: mira a lo largo de la fila |
| 42 | Diseño minimalista | Al bajar en Opciones o Edificios se perdía el botón Cerrar | 2 | Corregido: queda fijo arriba |
| 43 | Recuperación de errores | Si fallaba la carga, solo decía «recarga la página» junto a una barra vacía | 3 | Corregido: qué pasó, qué hacer y un botón, en cuatro casos distintos |
| 44 | Recuperación de errores | En un equipo lento no había salida | 2 | Corregido: a los 25 s ofrece la calidad ligera |
| 45 | Ayuda | Al terminar el recorrido el botón decía «Seguir» | 2 | Corregido: «Ver de nuevo» y acceso a Edificios |

La congelación venía de que los sombreadores se preparaban para un destino de imagen distinto del que se usa, y la gráfica los compilaba dos veces.

| Carga, misma PC, calidad ultra, primera visita | Antes | Ahora |
|---|---|---|
| Hasta poder entrar | 10,2 s | 5,9 s |
| Congelación más larga al final | 4,8 s | 0,8 s |

## Pendiente

| Heurística | Qué falta | De qué depende |
|---|---|---|
| Prevención y recuperación | Nadie puede avisar que un ambiente está mal, y 337 de 364 son supuestos | Servidor y base de datos |
| Prevención de errores | En celular, las etiquetas sobre el 3D miden 26 px; la lista ofrece lo mismo en 48 px | Aceptado por espacio |
| Ayuda | Prueba con 5 personas reales y con un celular real | Tu equipo |
