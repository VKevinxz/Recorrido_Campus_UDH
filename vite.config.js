import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// npm run build      -> dist/web             (para subir a un servidor: archivos separados, carga progresiva)
// npm run build:uno  -> dist/archivo-unico   (un solo HTML que abre con doble clic)
// npm run build:ds   -> dist/design-system   (la página del design system, en un solo HTML)
const uno = (outDir, input) => ({ base: './', plugins: [viteSingleFile()], build: { outDir, assetsInlineLimit: 1e9, chunkSizeWarningLimit: 1e5, target: 'es2022', rollupOptions: { input } } });
export default defineConfig(({ mode }) => mode === 'uno' ? uno('dist/archivo-unico', 'index.html') : mode === 'ds' ? uno('dist/design-system', 'design-system.html')
  : { base: './', build: { outDir: 'dist/web', assetsInlineLimit: 0, chunkSizeWarningLimit: 3000, target: 'es2022' } });
