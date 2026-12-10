# syntax=docker/dockerfile:1
# ============================================
# Stage 1: Vue.js Frontend bauen
# ============================================
FROM node:26-alpine AS builder

WORKDIR /build

# .npmrc muss mit: ohne legacy-peer-deps loest npm @vue/devtools-api anders auf
# (8.2.1 gehoistet statt 6.6.4) — der Container haette sonst einen anderen
# Abhaengigkeitsbaum als die lokale Entwicklung, ohne dass es auffaellt.
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

COPY src/ ./src/
COPY public/ ./public/
COPY index.html vite.config.js ./
RUN npm run build

# ============================================
# Stage 2: PHP 8.3 FPM + Apache Runtime
# ============================================
FROM php:8.3-fpm-bookworm

# System-Pakete (inkl. curl CLI fuer Healthcheck)
# postgresql-client-16 aus dem offiziellen PGDG-Repo, damit pg_dump zur DB-Version passt
RUN apt-get update && apt-get install -y --no-install-recommends gnupg \
    && curl -fsSL https://www.postgresql.org/media/keys/ACCC4CF8.asc \
       | gpg --dearmor -o /usr/share/keyrings/pgdg.gpg \
    && echo "deb [signed-by=/usr/share/keyrings/pgdg.gpg] http://apt.postgresql.org/pub/repos/apt bookworm-pgdg main" \
       > /etc/apt/sources.list.d/pgdg.list \
    && apt-get update && apt-get install -y --no-install-recommends \
    apache2 \
    certbot \
    cron \
    curl \
    libpq-dev \
    libxml2-dev \
    libcurl4-openssl-dev \
    libonig-dev \
    libicu-dev \
    libzip-dev \
    libpng-dev \
    libjpeg-dev \
    libwebp-dev \
    libfreetype-dev \
    unzip \
    postgresql-client-16 \
    ssl-cert \
    # Druck: das Backend (backend/api/print) ruft /usr/bin/latexmk auf, ohne das
    # Paket scheitert jede PDF-Vorschau mit "latexmk: not found" (exit code 127).
    # Paketliste wie in install/install.sh, damit die Druckvorlagen alle .sty/.cls
    # finden. lmodern und cm-super stehen hier ausdrücklich: wegen
    # --no-install-recommends kämen sie sonst nicht mit, und ohne skalierbare
    # Schriften müsste TeX Bitmap-Schriften in ein Verzeichnis erzeugen, das
    # www-data nicht beschreiben darf.
    texlive-latex-base \
    texlive-latex-recommended \
    texlive-latex-extra \
    texlive-fonts-recommended \
    texlive-pictures \
    texlive-lang-german \
    texlive-plain-generic \
    lmodern \
    cm-super \
    latexmk \
    # qrencode: GiroCode/EPC-QR auf Rechnungen (print.php)
    qrencode \
    # poppler-utils: pdfunite (Sammeldruck) und pdftoppm (Vorschaubilder im Vorlageneditor)
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

# PHP-Extensions. GD mit JPEG und WebP: die Medienbibliothek der
# Shop-Erweiterung erzeugt daraus die Vorschaubilder (Produktbilder liegen
# meist als WebP vor) und wandelt Bilder um — ohne WebP-Unterstützung
# entstünde kein einziges Vorschaubild.
RUN docker-php-ext-configure gd --with-jpeg --with-webp --with-freetype \
    && docker-php-ext-install -j"$(nproc)" \
    gd \
    pgsql \
    pdo_pgsql \
    mbstring \
    xml \
    curl \
    intl \
    zip

# Node.js fuer SSE-Server
RUN curl -fsSL https://deb.nodesource.com/setup_26.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Apache-Module aktivieren und Standard-Site abschalten (einmalig beim Build)
RUN a2enmod rewrite proxy_fcgi proxy proxy_http ssl headers env \
    && a2dissite 000-default

# Composer aus offiziellem Image
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

# --- Ab hier Dateien aus dem Repository: erst was sich selten ändert, zuletzt der
# --- Code. So bleiben die schweren Schichten oben und die Abhängigkeiten im Cache,
# --- wenn nur Quelltext geändert wurde.

# Apache-Sites und PHP-Konfiguration (oserp-ssl wird vom Entrypoint aktiviert,
# wenn ein Zertifikat vorhanden ist)
COPY docker/web/apache-http.conf /etc/apache2/sites-available/oserp-http.conf
COPY docker/web/apache-ssl.conf /etc/apache2/sites-available/oserp-ssl.conf
COPY docker/web/php.ini /usr/local/etc/php/conf.d/oserp.ini
RUN a2ensite oserp-http

# Entrypoint
COPY --chmod=755 docker/web/entrypoint.sh /entrypoint.sh

WORKDIR /var/www/html

# Lizenz und Lizenzhinweise der Drittkomponenten (Pflicht bei Weitergabe)
COPY LICENSE THIRD_PARTY_LICENSES.md ./

# PHP-Abhaengigkeiten: nur composer.json/.lock kopieren, damit die Installation im Cache
# bleibt, solange sich die Abhängigkeiten nicht ändern. Der Autoloader entsteht unten,
# nachdem der Code da ist.
COPY backend/composer.json backend/composer.lock ./backend/
RUN cd backend && composer install --no-dev --no-interaction --no-progress --no-autoloader --no-scripts

# SSE-Server Dependencies (ebenfalls nur über package*.json vom Code getrennt)
COPY backend/sse/package.json backend/sse/package-lock.json ./backend/sse/
RUN cd backend/sse && npm ci --omit=dev

# Backend kopieren (settings.ini, vendor und node_modules sind im .dockerignore ausgeschlossen)
COPY backend/ ./backend/

# Schema-Update von der Kommandozeile — braucht ./scripts/docker.sh demo-reseed
COPY tools/oserp-upstall.php ./tools/

# Autoloader erzeugen (vendor/autoload.php), Laufzeit-Verzeichnisse anlegen
RUN cd backend && composer dump-autoload --no-dev --optimize \
    && cd .. \
    && mkdir -p backend/log backend/data backend/backups /var/www/certbot /etc/ssl/oserp \
    && chown -R www-data:www-data backend/log backend/data backend/backups

# Frontend aus Build-Stage kopieren (ändert sich am häufigsten, deshalb ganz zuletzt)
COPY --from=builder /build/dist/ ./dist/

EXPOSE 80 443

ENTRYPOINT ["/entrypoint.sh"]
