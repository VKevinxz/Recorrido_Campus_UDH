# Recorrido Campus UDH en 3D

Recorrido web en 3D de la ciudad universitaria de La Esperanza (Universidad de Huánuco): siete edificios, la plaza y los murales, reconstruidos a partir de videos y fotos del campus. Hecho con Three.js y Vite, sin servidor propio.

## Desarrollo

```
npm install
npm run dev        # http://localhost:5199
npm run build      # web en dist/web
npm run build:uno  # un solo HTML en dist/archivo-unico
```

`npm run luz` recalcula la luz rebotada (`src/assets/luz.bin`) con el servidor de desarrollo abierto. Hace falta si cambian los colores, la forma de los edificios o el terreno.

## Despliegue

El `Dockerfile` compila la web y la sirve con nginx en el puerto 80. En Dokploy: tipo de compilación **Dockerfile**, puerto del dominio **80**.

## Documentos

- [Análisis y decisiones](Analisis%20y%20decisiones.md)
- [Design system](Design%20system.md)
- [Evaluación de usabilidad](Evaluacion%20de%20usabilidad.md)

Los interiores, las medidas y parte de la distribución son estimados; no sirve como plano técnico. Créditos de datos: colaboradores de OpenStreetMap y Copernicus Sentinel-2.
