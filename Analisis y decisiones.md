# Campus UDH en 3D: análisis y decisiones

28 de diciembre de 2026

## 1. Qué muestran los videos

Los cuatro son 4K, del 1 de diciembre de 2026. Mandan sobre cualquier otra fuente porque son lo más actual.

| Video | Duración | Aporta |
|---|---|---|
| Entrada UDH | 1:32 | Portón, caseta, plaza, escultura de tubos, bajada al Edificio 2 |
| Pabellón 2 hasta el portón | 1:23 | Paseo entre la plaza y el Edificio 1, plaza en sentido inverso |
| Recorrido del 2 al 7, ida y vuelta | 26:39 | Calle de pabellones, estadio, Edificio 7 por dentro, cancha, laboratorio, vía interna, buses, Edificio 1, escaleras del Edificio 2 |
| 5.º piso, pabellón 2 | 0:16 | Corredor superior con cielo raso a dos aguas |

## 2. Cómo son los pabellones

Todos comparten un mismo tipo: paños crema con filete negro, vigas y columnas celestes, ventanas oscuras corridas que se pliegan en zigzag, receso central con balcones curvos, corredor central abierto en los dos extremos, escaleras con descansos salientes y techo bajo a dos aguas color terracota.

| Edificio | Pisos | Lo que lo distingue |
|---|---|---|
| 1 | 5 | Zócalo azul oscuro, cubierta azul de buses al norte, rótulo de Educación Básica, Inicial y Primaria |
| 2 | 5 | Escalinata desde la plaza, piso ajedrezado celeste, 5.º piso visitable |
| 3 | 5 | Primer pabellón de la calle de adoquín |
| 4 | 6 + semisótano | La pendiente descubre un nivel más hacia el oeste |
| 5 | 6 + semisótano | Torre de ascensor vidriada |
| 6 | 6 | Junto al estadio, postes en el techo |
| 7 | 6 | Junto al río, tres aletas de concreto en el receso sur, paño ciego con ranuras en el extremo este, postes en el techo |

El terreno baja unos 33 m desde el portón hasta el Edificio 7, con cerca de 6 % de pendiente junto a los pabellones.

### Salidas y extremos (revisión del 28/12/2026)

| Edificio | Salida oeste | Base |
|---|---|---|
| 1 | Plataforma de adoquín con árbol y banca circular, dos tramos de gradas de canto amarillo hacia los buses y un acceso desde el camino sur | Video (22:05 a 22:50 y 24:50 a 25:15) |
| 2 | Escalinata recta con parapetos calados | La salida abierta se ve en 25:35; la forma de las gradas es **supuesta**, igual que en el Edificio 3 |
| 3, 4 y 5 | Escalinata con parapeto calado, pasamanos central, ventanas laterales y canto amarillo al pie | Video (4:15 y 18:20 a 19:55) |
| 6 | Escalinata corta | **Supuesta**: ese extremo no se grabó |
| 7 | Escalinata corta | Desnivel del terreno; sin toma cercana |

- En las dos puntas, el bloque sur sobresale unos 3,5 m respecto del ala norte, según la huella de OpenStreetMap. Los balcones de los extremos son diagonales, como en el video.
- El receso sur tiene rampa con bordes blancos y pasamanos en los Edificios 1 a 6. En el 4 lleva franjas turquesa.
- El Edificio 6 tiene la esquina sureste ciega, con ranura alta.
- Vigas, antepechos, zócalos y aleros se cortan en inglete: en cada esquina las dos piezas comparten la misma arista y no queda ranura (`registra` y `vol` en `src/pabellon.js`).
- En el último piso, las paredes suben hasta el techo a dos aguas, con dintel y viguetas lila, según el video del quinto piso. Antes el cielo raso quedaba 1 m más abajo y se veía abierto desde fuera.

## 3. Fuentes en línea

| Fuente | Uso |
|---|---|
| OpenStreetMap | Huellas de los Edificios 1 a 6, calles, prados, plaza y río |
| Terrain Tiles (AWS) | Relieve del campus y de los cerros |
| Sentinel-2 cloudless (EOX) | Color de los cerros y primera ubicación del Edificio 7 |
| Plan de infraestructura y prospecto de la UDH | Contexto institucional |

No encontré en línea fotos útiles ni un plano oficial de los pabellones numerados. El plano del 5.º nivel del Edificio 2 lo aportó el usuario. El aspecto de los edificios sale de los videos.

## 4. Tecnología elegida

| Decisión | Motivo |
|---|---|
| **Three.js con WebGL 2** | Abre en cualquier navegador actual, sin instalar nada, y también desde un archivo local |
| **Geometría métrica generada por código** | Medidas reales a partir del plano y del relieve, y una descarga muy pequeña |
| **Texturas generadas + murales reales** | Colores y patrones medidos en los fotogramas. Los murales del piso son los de los videos, enderezados a vista superior |
| **Oclusión ambiental N8AO, brillo suave, sombras dinámicas** | Dan volumen y profundidad a balcones, corredores y árboles |
| **Efectos propios de Ultra y Alta** | Luz volumétrica, neblina de valle, reflejos por edificio, pisos que reflejan y muros con desgaste. Las sombras que se suavizan con la distancia son solo de Ultra |
| **Vite** | Genera desde el mismo código el archivo único y la versión web |

Alternativas descartadas por análisis, sin llegar a probarlas:

- **Unity o Unreal:** en web implican descargas mucho mayores; en escritorio, instalación.
- **Gaussian splatting / fotogrametría:** los videos avanzan en línea recta, con gente en movimiento y vidrios oscuros. El resultado suele verse bien solo cerca de donde caminó la cámara, y los archivos son pesados.
- **Iluminación global en tiempo real:** en Three.js la opción mantenida (SSGI) exige WebGPU, y la de WebGL ya no se mantiene.
- **Desenfoque de movimiento y destellos de lente:** imitan una cámara, no el lugar, y ensucian un recorrido a 60 cuadros/s.
- **WebGPU:** hay reportes de menor rendimiento en escenas con muchas mallas y menos compatibilidad.

## 5. Calidad en web

La portada aparece primero y el motor 3D se descarga detrás. Mientras tanto, una maqueta ilustrada del campus se arma por etapas y se puede elegir por dónde empezar (`src/carga.js`). Se transfieren unos 2,7 MB para empezar; las fotos de comparación se piden solo al abrirlas.

La página elige el nivel según la tarjeta gráfica y apunta a **60 cuadros por segundo**: mide cuánto tarda cada cuadro, baja primero la resolución y, si no alcanza, quita efectos en orden. En **Opciones, Fluidez** se puede fijar la máxima calidad sin ajustes.

### Medido en este equipo, en el recorrido

| Gráfica | Ajuste | Resultado |
|---|---|---|
| RTX A5000 | Ultra, 1600×900 | 75 cuadros/s estables, el tope del monitor |
| RTX A5000 | Ultra, 1920×1080 | 75 cuadros/s; 12 a 13 ms por cuadro en el prado, el patio de buses y la calle del Edificio 4 |
| RTX A5000 | Ultra, 2560×1440 | 10 a 13 ms por cuadro |
| RTX A5000 | Ultra, 3840×2160 | 17 a 19 ms por cuadro; el ajuste automático baja un poco la resolución |
| Intel UHD 770 | Vista aérea, automático, ventana de 1584×805 | 57 a 61 cuadros/s, a 956×485 px |

Costo de los niveles sin ajuste automático, en la Intel a 1280×720: Ligera 10 a 13 ms, Media 20 a 21.

En Ultra la carga inicial tarda unos 6 s en este equipo.

En Ultra, la luz volumétrica cuesta unos 0,4 ms por cuadro y la oclusión ambiental fina unos 1,5 ms. Ningún efecto rompió los 60 cuadros/s, así que no se descartó ninguno.

**Importante:** el monitor de este equipo está conectado a la gráfica Intel, y Chrome la usa por defecto. Una página no puede cambiarlo. Para ver Ultra: Configuración de Windows, Sistema, Pantalla, Gráficos, Chrome, Alto rendimiento, y reiniciar Chrome. La página lo avisa la primera vez.

Otra ventana 3D abierta a la vez puede reducir la fluidez a la mitad.

### Realismo: qué hay en cada nivel

| Efecto | Dónde | Cómo |
|---|---|---|
| Luz rebotada con color | Todos los niveles | 15 456 sondas en los siete edificios, calculadas antes con trazado de rayos (cielo, sol y cuatro rebotes) para siete horas del día. La web solo lee el resultado (0,8 MB) |
| Exposición que se adapta | Todos | Al entrar a un corredor la imagen se aclara en alrededor de un segundo, como el ojo o una cámara |
| Cantos redondeados y pintura saltada | Ultra y Alta | Sombreado de las aristas salientes, de 8 mm a 2,5 cm. La silueta sigue siendo recta |
| Rugosidad y relieve fino | Ultra y Alta | Mapas propios para muros, pisos, madera, vidrio, techos, ladrillo y adobe |
| Relieve profundo | Ultra | Adoquín, adobe y ladrillo, hasta 14 m de la cámara |
| Sombras nítidas al contacto y suaves a distancia | Ultra | |
| Grano de película | Opcional, apagado al inicio | En Opciones y en Tomar foto |
| Desenfoque por distancia | Solo en Tomar foto | Clic para enfocar, zoom, luz y guardado de la imagen |

No se incluyeron cáusticas (no hay agua ni vidrio que las produzcan), desenfoque de movimiento ni aberración cromática (quitan nitidez al recorrido).

Los corredores reciben menos contraste y menos tinte del que da el cálculo puro, para acercarlos a cómo se ven en el video del quinto piso.

**Error corregido:** en la versión anterior la zona de sombras del sol quedaba fija en el centro del mapa. Casi todo el campus se veía sin sombras proyectadas y las sombras suaves de Ultra no se activaban.

Si se cambia la forma o el color de los edificios hay que recalcular la luz: `npm run dev` en una terminal y `npm run luz` en otra. Con `RAYOS=1024` tarda unos 3 minutos en este equipo.

### ¿Falta iluminación? Comparación medida con los videos

Se compararon 14 vistas con el mismo encuadre: fotograma del video, 3D anterior y 3D actual. La luz ya estaba resuelta (sol real, cielo como fuente de luz, luz rebotada, oclusión y exposición). La distancia con el video estaba sobre todo en contraste, color y materiales.

| Medida (0 a 255, promedio de 14 vistas) | Video | Antes | Ahora |
|---|---|---|---|
| Tono más oscuro (percentil 2) | 17,7 | 43,4 | 21,0 |
| Sombras (percentil 10) | 49,8 | 68,7 | 47,1 |
| Tono medio | 128,9 | 139,5 | 123,8 |
| Luces (percentil 90) | 179,5 | 194,9 | 192,7 |
| Superficie oscura | 10,3 % | 4,2 % | 12,3 % |
| Detalle fino | 6,6 | 5,6 | 6,2 |
| Saturación | 18,2 | 23,4 | 25,8 |

La saturación no mejoró: parte de la diferencia es el cielo, nublado en muchos fotogramas y despejado en el 3D.

Cambios aplicados:

- **Terreno:** el patio de buses bajaba unos 2 m en 9 m. Ahora sigue a nivel con el Edificio 1 y baja en un talud suave. Todas las calles tienen el perfil suavizado y la sección casi plana.
- **Adoquín:** la espiga dejaba un hueco oscuro por cada pieza vertical. Corregida, con piezas de 20 × 10 cm, color medido y manchas de uso.
- **Césped:** macollos, zonas secas, maleza, claros de tierra y flores amarillas. Las briznas son curvas y siguen las mismas manchas que el suelo.
- **Adobe:** bloques de 42 × 16 cm, revoque de barro a trozos y lavado de lluvia.
- **Buses y patio:** carrocería redondeada, banda de vidrio negro, rótulo UDH, segunda cubierta, vereda con borde amarillo y bancas.
- **Revelado:** ajuste de negros y contraste después del mapeo de tonos (`Revelado` en `src/efectos.js`).
- **Pintura, follaje y cerros:** colores acercados a los del video. La luz rebotada se recalculó.

Descartado por ahora: iluminación global en pantalla (SSGI). La luz rebotada ya está calculada de antemano y ese efecto pesa mucho en escenas abiertas.

Fuentes: [mapeo de tonos en Three.js](https://discourse.threejs.org/t/tone-mapping-overview/75204), [luz en escenas arquitectónicas](https://discourse.threejs.org/t/achieving-realistic-ambience-in-architectural-three-js-scenes/89753), [por qué un render se ve falso](https://blog.renderahouse.com/blog/why-renders-look-fake-6-common-problems-solved), [iluminación global en Three.js](https://discourse.threejs.org/t/global-illumination/91243).

### Salida entre los Edificios 1 y 2 (tres fotos del 28/12/2026)

Medido sobre las fotos, con la cámara a unos 1,6 m del piso: el Edificio 1 está cerca de 1,6 m más alto que el 2 y la explanada es casi plana. El modelo tenía 3,2 m de diferencia y resolvía la salida con dos escaleras laterales que no existen.

- **Escalinata:** de frente al Edificio 2, con 5 contrapasos amarillos que se abren hacia los lados, descanso y 5 más de cemento con canto amarillo. Tres pasamanos.
- **Jardineras:** muros enchapados en blanco con esquinas curvas, dos almendros de copa plana y sus bancas, y jardín alto al pie de la fachada.
- **Explanada:** pinturas "Bienestar Universitario" y flores, enderezadas desde las fotos; escultura de varillas de Arquitectura; línea amarilla al pie de la rampa.
- **Fachada oeste del Edificio 1:** ventanas más grandes y ninguna en el primer piso.
- **Muro camino a la plaza:** era una pared de unos 3 m y ahora es un muro bajo de 1,1 m con talud de césped, setos, arbustos altos, poste y letrero. La jardinera de la plaza invadía un tercio de la escalinata, así que se movió y la escalinata quedó libre.
- **Niveles:** piso del Edificio 1 a -1,60 m y del Edificio 2 a -3,25 m respecto del portón. La pendiente de las calles vecinas se ajustó a esos valores.

### Bordes de los edificios y escaleras interiores (auditoría del 28/12/2026)

Se compararon los siete edificios, vistos desde arriba y sin techo, con el video.

| Edificio | Orden de las franjas, desde la fachada | Fuente |
|---|---|---|
| 1 | Jardín con murete y concreto | Video (24:05 a 24:45) y fotos |
| 2 | Norte: jardín, vereda roja y prado. Sur: jardín y concreto | Video (25:30) y fotos |
| 3, 4 y 5 | Norte: jardín, franja azul, calle pintada, sardinel amarillo, vereda roja y prado. Sur y extremos: jardín, vereda roja y calle | Video (0:05 a 3:10 y 17:20 a 20:45) |
| 6 | Jardín y vereda roja con sardinel amarillo. El lado norte es **supuesto** | Video (3:55 a 4:50) |
| 7 | Tierra y grava, sin vereda ni jardín | Video (7:20 a 7:50) |

- **Causa de las superposiciones:** los prados de OpenStreetMap llegaban a 3 m de las fachadas. Se retiró solo el borde que mira a los edificios, entre 0,8 y 1,4 m en el 3, 4 y 5 (hasta 4 m en la esquina este del 3) y de 2 a 4 m en el 2. Queda una vereda de 2,3 m junto al 2 y una calle de 4,9 a 5,5 m junto a los otros tres.
- **Escaleras interiores:** pasamanos de madera a ambos lados de cada tramo, remate azul sobre el murete central, canto negro y amarillo, banda central azul y zócalo escalonado (video 25:41 a 26:34; en el 7, 7:50 y 9:25). El código del pasamanos existía, pero un comentario lo anulaba. En los Edificios 1, 3, 4, 5 y 6 se **supone** el mismo acabado.
- **Losetas azules:** se aclararon según el color medido en el video.

### Lado sur del Edificio 2 y portón posterior (diez fotos del 28/12/2026)

Las fotos se tomaron desde el 5.º piso del Edificio 2: unas por la ventana sur y otras desde el balcón oeste. Se calculó la posición de la cámara en nueve de ellas y, con eso, la ubicación en planta de lo que muestran. El error típico es de 1 a 2 m, mayor en lo que está lejos.

| Zona | Qué había en el 3D | Qué hay ahora |
|---|---|---|
| Entre el Edificio 2 y el muro | Césped plano con árboles al azar | Talud con seto, letras sembradas, escalera de diez pasos, terraza, casa baja de techo de fibrocemento, techo rojo curvo y subestación |
| Hacia la plaza | La plaza invadía la terraza | Rampa larga, escalera y segunda rampa, jardín triangular con arbolitos podados y pérgola circular roja |
| Muro perimétrico | Un solo muro crema | Cuatro tramos: crema con celeste, paños lila entre postes, tablas y adobe con marcos negros |
| Portón posterior | No existía | Reja, hoja corrediza negra, viga con alambre, caseta de techo naranja, vallas y flechas |
| Al otro lado | Prado | Vía de grava, lote con escombros, tunas y ruina de adobe, construcción de techo azul, playa de estacionamiento con cerco celeste y comercio blanco |
| Piso entre los Edificios 2 y 3 | Adoquín liso y un mural | Círculo "S", mural de odontología completo, globo de bienvenida, mural grande, franja celeste y borde en zigzag |

Los cuatro murales nuevos salen de las propias fotos, enderezadas. Las construcciones vecinas que aparecen en las fotos se ven en los dos entornos, Natural y Real.

Supuestos: las letras del talud están gastadas. Se lee "UNIVERSIDAD" a un lado de la escalera y, con menos seguridad, "HUÁNUCO LA ESPERANZA" al otro. Las caras que las fotos no muestran (sur de la casa, espaldas de la caseta y la subestación) y las alturas son estimadas. No se copiaron personas, vehículos ni placas.

### Huecos y remates (auditoría del 28/12/2026)

Se recorrió todo lo pisable de los siete edificios y del exterior con un detector que mira en cuatro direcciones y marca cada cara vista por detrás, es decir, cada pared que en pantalla desaparece. Después se comparó antes y después desde los mismos puntos: `revision/Huecos y remates antes y despues.jpg`.

| Dónde | Qué fallaba | Qué hay ahora |
|---|---|---|
| Bajo la escalera de planta baja, 7 edificios | El muro de cierre solo existía por fuera: desde dentro se veía el jardín | Muro con zócalo también por dentro |
| Escaleras, todos los pisos | Rendijas con cielo entre tramos, descansos y losas; filos celestes que atravesaban el muro | Losas con canto cerrado y pilares sin filo interior |
| Volumen de la escalera oeste | Quedaba a 10 o 20 cm de la fachada | Llega hasta la fachada |
| Edificio 5, receso del ascensor | Sin piso, sin baranda en los pisos altos y con la torre hueca; la rampa acababa en un vidrio | Vestíbulo con piso y entrada por la rampa, frente de ascensor en cada piso y baranda |
| Fachadas plegadas y último piso | Pilares, vigas del techo y paño del receso del Edificio 7 abiertos por un lado | Cerrados |
| Lado sur | Hueco triangular junto a la escalera de la plaza, muros que no se tocaban, bases en el aire y césped fuera del murete | Muros unidos y enterrados; piso recortado al muro |
| Viguetas de los corredores | Extremo abierto donde nace la escalera | Con testa |
| Casas bajas y muro perimétrico | Techos sin cara inferior y separados del muro, hastiales y franja celeste abiertos | Techos con espesor apoyados en el muro, hastiales y franja cerrados |
| Barandas | Tubos huecos en los extremos | Con tapa |
| Al caminar | Se atravesaban las casas, la columna del receso y las barandas de rampas y gradas, y la cámara se metía en la fachada | Son sólidas; la cámara guarda 36 cm con la fachada |

El detector pasó de 1558 grupos de caras vistas por detrás dentro y junto a los edificios a 132, que son líneas finas en aristas y ranuras de los antepechos. En el exterior pasó de 257 celdas a 1. No queda ningún muro con la base en el aire, y los saltos bruscos de altura al caminar bajaron de 125 a 10, todos de unos 40 cm en dos bordillos.

Supuestos: los videos no muestran qué hay bajo el segundo tramo de la escalera ni el frente del ascensor del Edificio 5. El cierre, las puertas, la baranda y la entrada abierta son una solución razonable, no una copia.

### Entorno

- **Natural (por defecto):** sin casas. Prados, arboledas y matorral, con cerros en verde de temporada de lluvias; la roca asoma en lo alto y en lo empinado. Es una versión embellecida, no el aspecto actual.
- **Real:** cerros secos y barrio alrededor. **Comparar con foto real** cambia solo a este entorno.

## 6. Distribución de los edificios

La vista **Edificios** centra la cámara en el pabellón elegido. Al abrir un piso, el techo y los pisos de arriba se levantan y los muros quedan a 1,3 m, como en las maquetas de inmobiliaria. **Ver desde arriba** lo muestra como plano.

De 364 ambientes, 22 están confirmados, 5 tienen referencia de piso y 337 son supuestos. Cada uno lo dice en su ficha.

| Nivel | Qué significa |
|---|---|
| Confirmado | Consta en el plano, en un video o en un documento |
| Referencia | Consta el piso, no el aula exacta |
| Supuesto | Propuesta nuestra, por verificar |

| Edificio | Qué funciona | Base |
|---|---|---|
| 1 | Enfermería, Educación Básica. 101 Bienestar, 105 Centro Asistencial de Salud, 507 Manualidades | [Simulacro 2023](https://bienestar.udh.edu.pe/docs/INFORME_SIMULACRO_31_DE_MAYO_2023.pdf), [servicios UDH](http://udh.edu.pe/transparencia/serviciossocialdeportivocultural.aspx), [talleres 2023-2](https://bienestar.udh.edu.pe/talleres.php) |
| 2 | Ingenierías Civil, Ambiental y de Sistemas, Arquitectura. 201 Física, 301 Electrónica, 5.º piso completo | Plano del 5.º nivel, videos, simulacro 2023, [Sistemas en el 4.º piso](https://www.facebook.com/UDHPAISI/) |
| 3 | Psicología, Obstetricia. 301 Pastoral | Simulacro 2023, servicios UDH |
| 4 | Derecho, biblioteca en el semisótano, talleres culturales en 507 y 601 a 607 | Simulacro 2023, servicios UDH, [tesis 2023](https://repositorio.udh.edu.pe/server/api/core/bitstreams/80446ef8-2d6a-4e78-abf0-21f0b3caf315/content) |
| 5 | Administración, Contabilidad, Marketing, Turismo. Decanato y Posgrado en el 2.º piso | Simulacro 2023, [acta 2020](http://www.udh.edu.pe/doc/2020/actas/CSFEmp09032020.pdf), [directorio](https://www.planetaperu.pe/udh-la-esperanza-F170BC30F1ED0) |
| 6 | Odontología: **supuesto**. Es el único programa sin edificio en la lista de 2023 | Ninguna fuente directa |
| 7 | Laboratorios de Salud: **supuesto**. Solo consta el número 104 y un baño | Video |

**Cómo se usó el plano.** El del 5.º nivel del Edificio 2 dio el patrón de los otros pisos: cuatro aulas al sur, tres al norte, baños al noroeste y escaleras en dos esquinas. La numeración empieza al este. En el plano, la escalera noreste está unos 4 m más adentro que en el modelo, y la esquina noroeste aparece vacía; se mantuvo el modelo, que sigue los videos.

**Para corregir un ambiente:** cambia su línea en `DATOS`, en `src/ambientes.js`, y vuelve a generar. El plano, la lista, el corte 3D y la placa del corredor se actualizan solos.

**Enlace directo a un piso:** agrega `?edificio=2&piso=5` a la dirección.

## 7. Qué se comprobó

- Las dos versiones, abiertas en Chrome real, cargan sin errores de programa.
- La ruta guiada de 7:41 no tiene tramos bloqueados.
- A pie se llega a todos los pisos de los siete edificios, y no se atraviesan sus fachadas (840 intentos, 0 cruces). Se recorrieron de ida y vuelta 34 trayectos: ambos extremos, rampas y las dos escaleras de cada edificio.
- La fachada sur del Edificio 7 se rehízo con siete fotogramas del recorrido.
- 14 vistas comparadas con su fotograma real. Están en el botón **Comparar con foto real**.
- La vista Edificios se probó con clics en el edificio, su etiqueta, el plano y el buscador, en escritorio y tamaño de celular. Abrir 117 pisos seguidos no acumuló memoria.
- Tamaño de celular, vertical y horizontal, con palanca táctil: **simulado en el navegador, no en un teléfono físico**.
- Lado sur y portón: siete caminatas nuevas (escaleras, rampas, calle, caseta y murales) pasan de ida y vuelta, y no se atraviesan el muro, la casa, la subestación, la caseta ni el portón. Las 70 caminatas y los 41 pisos anteriores seguían bien, el recorrido guiado no roza nada y en ultra a 1920 × 1080 se mantienen 75 fps en este equipo.
- Tras cerrar huecos y remates: 72 caminatas de ida y vuelta, 41 pisos, 0 fachadas y 0 casas atravesadas, y recorrido guiado sin bloqueos ni choques.

## 8. Límites

- El Edificio 7 se ubicó cruzando siete fotogramas del video, el satélite y el eje de la vía. Queda un margen de alrededor de 1,5 m. Su fachada norte no aparece de cerca en los videos y sigue el patrón de los demás.
- Las alturas y medidas interiores se estimaron de los videos. No sirve como plano técnico.
- Los videos no entran en las aulas. El mobiliario del corte es ilustrativo, y a pie las aulas siguen cerradas.
- El semisótano se dibuja a nivel del suelo para que el terreno no lo tape.
- El lado sur y el portón posterior se midieron sobre fotos: margen de 1 a 2 m, y más en lo que queda al otro lado de la vía.
- En el entorno Real, las casas del barrio son genéricas, puestas sobre calles reales.
- No hay personas en la escena 3D ni placas en los vehículos. En la foto real del portón se ven personas lejanas, sin rasgos reconocibles.

## 9. Publicar en web

1. Sube **todo el contenido** de `dist/web` a cualquier alojamiento estático (hosting de la universidad, Netlify, Cloudflare Pages). Funciona también dentro de una subcarpeta.
2. Activa la compresión gzip o Brotli para `.js` y `.css`.
3. Da caché larga (un año) a `assets/`: sus nombres cambian en cada versión. A `index.html`, ninguna.
4. No borres los créditos de Opciones: las licencias de OpenStreetMap y Sentinel-2 los exigen.
5. Antes de hacerlo público, conviene tener el visto bueno de la UDH, porque usa su nombre, escudo y murales.

El repositorio incluye un `Dockerfile` que ya hace los pasos 1 a 3 (compila, comprime y sirve con nginx en el puerto 80); es lo que usa Dokploy.

Para regenerar tras cambiar el código: `npm install`, luego `npm run build` (web) y `npm run build:uno` (archivo único).

## 10. Interfaz y design system

La interfaz usa el design system de copiloto adaptado: ver `Design system.md` y `Evaluacion de usabilidad.md`. Se mantiene JavaScript sin framework: los componentes son clases CSS y no hace falta React.

El rediseño no añade carga gráfica: con la RTX A5000 en ultra a 1080p, la geometría es idéntica, se mantienen 75 cuadros por segundo y la tarjeta trabaja cerca del 37 % en ambas versiones. El dato «ms de gráfica por cuadro» de Detalles técnicos a veces marca unos 12 ms en lugar de 5 con esa misma carga; es un error de lectura y no baja la calidad automática mientras los cuadros por segundo se mantengan.
