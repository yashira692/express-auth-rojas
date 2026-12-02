# express-auth-rojas

API REST con autenticación **JWT**, Express y MongoDB Atlas, desplegada en Render con CI/CD mediante GitHub Actions.
Tarea del Laboratorio 08 de Desarrollo de Aplicaciones Web Avanzado (TECSUP) – Yashira Rojas Alarcon.

## Endpoints

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| GET | `/` | No | Estado del API |
| POST | `/api/auth/register` | No | Registra un usuario (`name`, `email`, `password`) |
| POST | `/api/auth/login` | No | Inicia sesión y devuelve el token JWT |
| GET | `/api/auth/profile` | Sí | Datos del usuario autenticado |
| GET | `/api/auth/users` | Sí | Lista de usuarios |

Las rutas protegidas necesitan la cabecera `Authorization: Bearer <token>`.

## Ejecutar en local

1. Copiar `.env.example` como `.env` y completar `MONGO_URI` y `JWT_SECRET`.
2. `npm install`
3. `npm run dev`

## Despliegue continuo

Cada `push` a la rama `main` ejecuta `.github/workflows/deploy.yml`, que llama al Deploy Hook de Render guardado en el secreto `RENDER_DEPLOY_HOOK_URL`.

## Historial de despliegue

- Despliegue automático verificado: cada push a `main` dispara GitHub Actions, que llama al Deploy Hook de Render.
