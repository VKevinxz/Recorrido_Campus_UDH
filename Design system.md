# Design system del Campus UDH en 3D

Basado en el de Copiloto de Investigación UDH (`copiloto2-frontend`), para que ambos se vean como productos de la misma universidad. La versión navegable está en `dist/design-system/Design system.html`: lee los valores reales y calcula el contraste en el momento.

## Dónde está cada cosa

| Archivo | Contenido |
|---|---|
| `src/ds/tokens.css` | Colores, letra, espacios, esquinas, sombras y movimiento, en claro y oscuro |
| `src/ds/componentes.css` | Botón, grupo, panel, pastilla, ficha, fila, campo, aviso, estado vacío, avance de carga, fallo con salida y tarjeta de elección |
| `src/ds/iconos.js` | 36 iconos de Lucide, el juego que usa copiloto |
| `src/ds/tipos.js` | Color e icono de cada tipo de ambiente; también pintan el piso en 3D |
| `src/ds/ilustraciones.js` y `src/assets/il/` | 18 ilustraciones generadas con Codex |
| `src/ds/tema.js` | Tema claro u oscuro |
| `src/estilo.css` | Solo la disposición de esta aplicación |

## Reglas

1. La interfaz usa nombres semánticos (`--color-acento`), nunca un color suelto ni un primitivo (`--udh-teal-700`). Las excepciones son el texto azul marino sobre las fichas de color, que es igual en ambos temas, y lo que se dibuja encima del 3D.
2. Siete tamaños de letra (`--t-1` a `--t-7`) y seis espacios (`--e-1` a `--e-6`).
3. Un solo botón primario por panel.
4. El color nunca informa solo: la certeza lleva texto y los tipos de ambiente llevan icono.
5. Todo botón de solo icono lleva `aria-label` y `title`.
6. 40 px de alto con ratón y 44 px en pantallas táctiles.
7. Con «reducir movimiento» activado en el sistema no hay transiciones.

## Qué se tomó de copiloto y qué cambió

| Tema | Copiloto | Campus | Motivo |
|---|---|---|---|
| Letra | Plus Jakarta Sans | Igual | |
| Paleta | Teal, dorado, marino y grises | Los mismos valores | |
| Botón principal | Blanco sobre `#3BAC90`, contraste 2,8:1 | Blanco sobre `#0f766e`, 5,5:1 | El mínimo para texto es 4,5:1 |
| Dorado con texto blanco | 1,9:1 | No se usa | Mismo motivo |
| Pastillas de estado | Fondo suave con punto | Igual | |
| Botones y tarjetas | Radio de 11 px, tarjetas de 16 px sin borde | Igual | |
| Tema oscuro | Sigue al sistema y se puede cambiar | Igual | Los temas de lluvia y de evento no se trajeron |
| Iconos | Lucide 0.460 | Igual, sin React | |
| Logotipo | Copiloto de Investigación | Universidad de Huánuco | Es otro producto |

Los dos contrastes bajos también afectan a copiloto. No se tocó nada en sus carpetas.

La letra Rokkitt sigue dentro del 3D porque imita los rótulos reales de los edificios.

## Ilustraciones

Se generaron con Codex el 28 de diciembre de 2026, con las figuras y fondos de copiloto y capturas de este proyecto como referencia. Las personas son ficticias y sin rasgos.

Para hacer una nueva, adjunta una ilustración existente y usa estas instrucciones comunes:

> Genera ilustraciones con tu herramienta de generación de imágenes. No escribas código para dibujarlas y no hagas nada más.
> Estilo: el de las figuras de ref-estilo.jpg (primera imagen adjunta): vectorial plano, formas limpias, sombras suaves en dos tonos, sin contornos negros.
> Paleta obligatoria: teal #3BAC90, teal oscuro #0f766e, menta #ccfbf1, azul marino #011B4B, dorado #E9CE7D, blanco y grises claros.
> Sin texto, sin letras, sin números, sin logotipos, sin marcas de agua. Las personas, si las hay, son ficticias y sin rasgos en la cara, como en la referencia.
> Guarda cada resultado como PNG en la carpeta de trabajo actual, con el nombre exacto indicado. Al final responde solo con la lista de archivos guardados.

Instrucciones por grupo:

Fondos de la primera portada, ya retirados:

> Imagen 1: fondo-claro.png, horizontal 16:9. Mismo ambiente que ref-fondo-claro.png: cielo casi blanco y colinas onduladas menta. A la derecha, sobre una colina, varios pabellones universitarios en fila como el de ref-edificio.jpg: cinco pisos, muros crema, vigas celestes, ventanas corridas oscuras y techo color teja suave. La mitad izquierda queda vacía y tranquila, porque encima va una tarjeta.
> Imagen 2: fondo-oscuro.png, la misma composición exacta de noche, con el tratamiento de ref-fondo-oscuro.png: azul marino profundo, colinas petróleo, algunas ventanas encendidas en dorado.

> Cuatro imágenes cuadradas con fondo transparente, que se entiendan a 96 px:
> 1. modo-recorrido.png: camino sinuoso con tres puntos de parada y un pabellón pequeño al final.
> 2. modo-caminar.png: estudiante sin rasgos en la cara, suéter teal y mochila, caminando de perfil por una vereda.
> 3. modo-aerea.png: isla isométrica pequeña con tres pabellones, árboles y una flecha curva que gira alrededor.
> 4. modo-edificios.png: pabellón isométrico con el techo y el piso superior levantados, dejando ver aulas por dentro, como en ref-piso.jpg.

> Cuatro imágenes cuadradas con fondo transparente. Cada una es una sala pequeña isométrica vista desde arriba en corte, con dos muros bajos y pocos muebles, todas con el mismo ángulo, escala y luz:
> 1. tipo-aula.png: carpetas en filas, pizarra y escritorio docente, piso dorado suave.
> 2. tipo-lab.png: mesas de laboratorio con microscopio, matraces y una computadora, piso teal.
> 3. tipo-taller.png: mesas de dibujo con planos y maquetas, piso terracota suave.
> 4. tipo-oficina.png: escritorio, computadora, archivador y dos sillas, piso azul suave.

> Cuatro imágenes cuadradas con fondo transparente. Las tres primeras son salas pequeñas isométricas vistas desde arriba en corte, con dos muros bajos y pocos muebles, todas con el mismo ángulo, escala y luz:
> 1. tipo-salud.png: camilla, biombo y escritorio de consulta, piso rosado suave.
> 2. tipo-comun.png: estantes con libros, mesa de lectura y sillas, piso verde suave.
> 3. tipo-serv.png: lavamanos, dos cabinas y un estante con cajas, piso gris claro.
> 4. sin-resultados.png: lupa grande sobre un plano de edificio doblado, con un pequeño destello dorado.

Pantalla de carga. Primero se generó la maqueta terminada, con `modo-aerea.png` como estilo y una vista aérea del modelo 3D como distribución. Las otras etapas salen de editarla, para que calcen al superponerse:

> maqueta-4.png: maqueta isométrica del campus sobre una base de terreno de esquinas redondeadas y canto grueso en teal. Distribución: seis pabellones en fila en suave curva a lo largo de una calle de adoquín, el del extremo derecho junto a una plaza blanca con jardineras curvas; detrás, prados verdes separados por veredas; atrás a la izquierda, un campo de fútbol; al fondo, el séptimo pabellón junto a una cancha sintética pequeña. Hileras de árboles y cipreses, dos cerros bajos al fondo, tres buses blancos y algunos estudiantes diminutos.
> maqueta-3.png: parte de maqueta-4.png y quita árboles, buses, personas y cerros.
> maqueta-2.png: parte de maqueta-3.png y quita calle, veredas, prados, plaza y canchas.
> maqueta-1.png: parte de maqueta-2.png y quita los pabellones: queda el plano del campus en líneas blancas.
> En todas se conserva exactamente el mismo encuadre, tamaño, posición y contorno de la base.

> 1. carga-conexion.png: isla isométrica con un pabellón y, delante, un cable teal con el enchufe separado de su toma. Tono amable, sin señales de alarma.
> 2. carga-grafica.png: laptop isométrica; de la pantalla sobresale un pabellón a medio armar, la mitad sólida y la otra en líneas de alambre teal.

Después se exporta a WebP de 288 px (400 px las de fallo, 1000 px la maqueta), se guarda en `src/assets/il/` y aparece sola en la página del design system.

La biblioteca ilustra «Espacio común» solo cuando el ambiente es una biblioteca o sala de lectura. En Karate o Tenis de Mesa no se muestra imagen.

## Licencias

Plus Jakarta Sans y Rokkitt: OFL. Lucide: ISC. Los textos están junto a los archivos.
