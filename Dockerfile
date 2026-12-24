FROM node:22-alpine AS site
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Endereço público do site, usado nos links de compartilhamento e no mapa do site.
ARG SITE_URL
ENV ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=site /app/dist /srv
