FROM node:24-bookworm

COPY --from=python:3.12-slim-bookworm /usr/local /usr/local

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3-pip \
  && rm -rf /var/lib/apt/lists/* \
  && ln -sf /usr/local/bin/python3 /usr/local/bin/python3.12 \
  && python3 --version

WORKDIR /app/web

COPY web/package.json web/package-lock.json ./
RUN npm ci

COPY web ./
COPY ["Version 02", "/app/Version 02"]

ENV PYTHON_BIN=python3
EXPOSE 3000

CMD ["sh", "-c", "node scripts/migrate.mjs && npm run dev -- --hostname 0.0.0.0"]
