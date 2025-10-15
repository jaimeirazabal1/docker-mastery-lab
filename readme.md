# Docker Mastery Lab: NestJS + Astro + MySQL + Nginx + Compose

Entorno de producción en contenedores con:
- Backend: NestJS + TypeORM + MySQL
- Frontend: Astro, servido por Nginx con reverse proxy a `/api`
- Base de datos: MySQL 8.0 con script de inicio
- Orquestación: Docker Compose, healthchecks, variables `.env`, rotación de logs

## Requisitos
- Docker Desktop (o Docker + Docker Compose v2)
- Node.js (opcional, solo si desarrollas fuera de contenedores)

## Estructura
```
backend/                 # NestJS (TypeORM, CRUD usuarios)
  ├─ src/
  ├─ Dockerfile
  └─ package.json
frontend/                # Astro (UI lista/crea usuarios)
  ├─ src/pages/index.astro
  ├─ Dockerfile
  └─ nginx.conf          # reverse proxy /api → backend:3000
database/
  └─ init.sql            # crea BD y tabla users con dato demo
nginx/
  └─ nginx.conf          # referencia/ejemplo
.env                      # variables (basado en .env.example)
docker-compose.yml        # orquestación
```

## Arranque rápido
1) Copia variables y ajusta si lo deseas
```bash
cp .env.example .env
```
2) Construye e inicia todos los servicios
```bash
docker-compose up -d --build
```
3) Accede a los servicios
- Frontend: http://localhost
- Backend directo: http://localhost:3000/health
- Backend vía proxy: http://localhost/api/health
- API usuarios: GET/POST http://localhost/api/users
- phpMyAdmin: http://localhost:8080 (root/password)

## Desarrollo
- Los Dockerfiles usan multi-stage. Para aplicar cambios:
```bash
# Backend
docker-compose build backend && docker-compose up -d backend

# Frontend
docker-compose build frontend && docker-compose up -d frontend
```

## Detalles técnicos
- Nginx sirve Astro y proxea `/api/` → `backend:3000/` (ver `frontend/nginx.conf`)
- NestJS usa TypeORM con MySQL; entidad `User` y CRUD básico
- Healthchecks: frontend (HTTP 200 /), backend (HTTP 200 /health), MySQL (mysqladmin ping)
- Logs: driver `json-file` con rotación (`max-size: 10m`, `max-file: 3`)
- Variables: `.env` evita credenciales hardcodeadas (ver `.env.example`)

## Endpoints clave
- `GET /api/health` → estado del backend
- `GET /api/users` → lista usuarios
- `POST /api/users` → crea usuario `{ name, email }`
- `PUT /api/users/:id` → actualiza usuario
- `DELETE /api/users/:id` → elimina usuario

## Ejemplos rápidos
```bash
# Listar usuarios (vía Nginx)
curl http://localhost/api/users | jq .

# Crear usuario
curl -X POST http://localhost/api/users \
  -H 'Content-Type: application/json' \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

## Limpieza
```bash
docker-compose down -v
```

## Problemas comunes
- MySQL tarda en estar listo: los healthchecks esperan hasta OK.
- Puerto ocupado: ajusta `*_PORT` en `.env`.
- 404 en `/api/*`: confirma `location /api/ { proxy_pass http://backend:3000/; }`.

## Licencia
MIT