# Practica-Final-Devops

Aplicación de ejemplo para la práctica final de DevOps con CI/CD.

## Contenido

- `app.js` - aplicación Express con un endpoint `GET /` que devuelve un mensaje Hola Mundo.
- `server.js` - arranca el servidor en `PORT 3000`.
- `tests/app.test.js` - prueba unitaria con Jest y Supertest.
- `Dockerfile` - build de la aplicación en un contenedor.
- `.github/workflows/ci-cd.yml` - pipeline de GitHub Actions.

## Flujo CI/CD

El workflow `CI/CD Pipeline` ejecuta:

1. `npm install`
2. `npm test`
3. Construye y publica la imagen Docker en Docker Hub
4. Despliega en Render si están configuradas las variables de entorno

## Variables secretas necesarias

En el repositorio de GitHub, configura los siguientes secrets:

- `DOCKERHUB_USERNAME` - usuario de Docker Hub
- `DOCKERHUB_TOKEN` - token de acceso de Docker Hub
- `RENDER_API_KEY` - API key de Render (opcional)
- `RENDER_SERVICE_ID` - ID del servicio Render (opcional)

> El job de despliegue a Render sólo se ejecuta si `RENDER_API_KEY` y `RENDER_SERVICE_ID` están configurados.

## Comandos locales

```bash
npm install
npm test
npm start
```

## Docker

Construir imagen localmente:

```bash
docker build -t practica-final-devops .
```

Ejecutar contenedor:

```bash
docker run -p 3000:3000 practica-final-devops
```

Luego abre `http://localhost:3000`.
