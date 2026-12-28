# 1) Compila la web con Vite
FROM node:24-alpine AS web
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY index.html vite.config.js ./
COPY src ./src
RUN npm run build && find dist/web -type f \( -name '*.js' -o -name '*.css' -o -name '*.html' -o -name '*.bin' \) -exec gzip -9 -k {} +

# 2) La sirve con nginx en el puerto 80
FROM nginx:1.28-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web /app/dist/web /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=4s --start-period=5s CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
