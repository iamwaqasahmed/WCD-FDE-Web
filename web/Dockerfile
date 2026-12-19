FROM node:24-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 python3-pip python3-venv \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app/web

COPY web/package.json web/package-lock.json ./
RUN npm ci

COPY web ./
COPY ["Version 02", "/app/Version 02"]

ENV PYTHON_BIN=python3
EXPOSE 3000

CMD ["sh", "-c", "node scripts/migrate.mjs && npm run dev -- --hostname 0.0.0.0"]
