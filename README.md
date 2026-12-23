# TaskFlow

TaskFlow es una aplicación de gestión de tareas hecha con HTML, CSS y JavaScript vanilla. El navegador consume una API REST en Express; el estado de las tareas se conserva en memoria en el servidor y no utiliza `LocalStorage`.

## Funcionalidades

- Crear, editar, completar y eliminar tareas.
- Reordenar tareas mediante drag & drop y borrar las completadas.
- Filtrar tareas y consultar estadísticas de progreso.
- Mostrar estados de carga, éxito y error cuando el cliente se comunica con la API.
- Validar las entradas y responder con códigos HTTP semánticos.

## Arquitectura

```text
taskflow/
├── server/
│   ├── .env.example           # Plantilla de configuración local
│   ├── package.json           # Dependencias y comandos del API
│   ├── public/                 # Frontend estático servido en la raíz
│   │   ├── index.html
│   │   ├── style.css
│   │   ├── script.js
│   │   └── src/api/client.js   # Cliente fetch; único punto de acceso HTTP
│   ├── postman/               # Colección de pruebas de red
│   ├── src/
│   │   ├── config/env.js      # Carga y validación del entorno
│   │   ├── controllers/       # Validación HTTP y respuestas
│   │   ├── routes/            # Mapeo de rutas a controladores
│   │   ├── services/          # Reglas del dominio y almacenamiento en memoria
│   │   └── index.js           # Middlewares, montaje y arranque de Express
│   └── test/                  # Pruebas de integración HTTP con node:test
└── docs/backend-api.md        # Referencia de herramientas y decisiones
```

### Frontend

El frontend vive en `server/public/` y no necesita un framework ni un paso de compilación: `index.html` define la página, `style.css` sus estilos y `script.js` la interfaz y sus interacciones. `src/api/client.js` centraliza las llamadas con `fetch`, de modo que la interfaz no construye peticiones HTTP por su cuenta. En local apunta a `http://localhost:3000/api/tasks`; en despliegue usa `/api/tasks` en el mismo origen. Si se aloja el frontend en otro origen, se puede configurar `window.TASKFLOW_API_URL` antes de cargar el cliente.

### Backend

El backend vive en `server/src/` y se ejecuta con Node.js y Express. `src/index.js` configura CORS, el análisis de cuerpos JSON y la ruta `/api/tasks`; las rutas envían cada petición a los controladores, que validan los datos y delegan las operaciones del dominio a los servicios. Los controladores devuelven respuestas HTTP con JSON, excepto las operaciones de borrado satisfactorias, que responden `204` sin cuerpo.

El cliente envía las acciones de la interfaz al API con `fetch`; Express las procesa y devuelve el resultado para que la página actualice su estado. En local, el mismo servidor Express sirve los archivos de `public/` y el API, por lo que solo hace falta iniciar un proceso. La API devuelve tareas con el formato `{ "id", "text", "priority", "done", "createdAt" }`. Los datos viven en un array en memoria: se pierden al reiniciar el proceso y no se comparten entre instancias. Esta persistencia simulada es intencional para el laboratorio; no es almacenamiento duradero para producción.

## Requisitos y puesta en marcha

Se necesita Node.js 18 o posterior y npm.

1. Copia la plantilla y configura el puerto:

   ```sh
   cd server
   cp .env.example .env
   ```

   En Windows PowerShell, usa `Copy-Item .env.example .env`. El archivo local `server/.env` está excluido por Git.

2. Instala las dependencias e inicia la aplicación:

   ```sh
   npm install
   npm run dev
   ```

   El servidor sirve la interfaz y el API desde `http://localhost:3000`. `npm start` inicia el proceso sin Nodemon.

La página raíz carga el frontend estático y `/api/tasks` expone el API. No hace falta iniciar un servidor estático adicional.

## Despliegue en Vercel

Para replicar el despliegue desde GitHub:

1. En Vercel, importa el repositorio `gwfuceac/taskflow` como un proyecto nuevo o conéctalo al proyecto existente.
2. En los ajustes del proyecto, configura **Root Directory** como `server`. Ahí están `package.json`, `src/index.js` y `public/`. Vercel detecta Express; no hace falta definir un comando de build ni un directorio de salida.
3. En **Settings → Environment Variables**, crea `PORT` con el valor `3000` para los entornos **Production** y **Preview**. La aplicación valida que esta variable exista al arrancar. Guarda los cambios.
4. Despliega el proyecto. Vercel ejecuta la aplicación Express exportada desde `src/index.js` como una función y sirve los archivos estáticos de `public/`; no se necesita desplegar el frontend por separado.
5. Abre la URL del despliegue: `/` debe mostrar la aplicación y `/api/tasks` debe responder con un array JSON. El cliente usa automáticamente el mismo origen para llamar al API. Al conectar Git, los cambios en ramas de trabajo generan despliegues Preview y los cambios en la rama de producción generan el despliegue de Production.

La variable local `server/.env` no se sube a Vercel; configura las variables en los ajustes del proyecto. El API mantiene sus tareas en memoria, así que los datos no son permanentes y pueden no compartirse entre instancias o despliegues. Para una web estática en otro origen, establece `window.TASKFLOW_API_URL` antes de cargar `src/api/client.js` con la URL base completa del API, por ejemplo `https://api.ejemplo.com/api/tasks`; CORS ya está habilitado en Express.

## API REST

Base URL: `http://localhost:3000/api/tasks`

| Tecnologías | Método | Ruta | Uso | Respuesta satisfactoria |
|---|---|---|---|---|
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP/JSON | `GET` | `/` | Obtener todas las tareas | `200` y array JSON |
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP/JSON | `POST` | `/` | Crear una tarea | `201` y la tarea creada |
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP/JSON | `PATCH` | `/:id` | Cambiar `text`, `priority` o `done` | `200` y la tarea actualizada |
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP/JSON | `PUT` | `/order` | Guardar el orden completo de las tareas | `200` y array ordenado |
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP (sin cuerpo de respuesta) | `DELETE` | `/completed` | Borrar las tareas completadas | `204` |
| JavaScript vanilla (`fetch`), Node.js + Express, HTTP (sin cuerpo de respuesta) | `DELETE` | `/:id` | Borrar una tarea | `204` |

Ejemplo de creación:

```sh
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"Preparar demo\",\"priority\":\"high\"}"
```

`text` es obligatorio, debe contener caracteres distintos de espacios y no superar 120 caracteres. `priority` acepta `high`, `medium` o `low`; si se omite, se usa `medium`. La API responde `400` ante datos inválidos. La modificación solo admite los campos `text`, `priority` y `done`; el endpoint de orden requiere todos los IDs actuales, sin repeticiones ni desconocidos.

Ejemplos de respuestas de error:

```json
// POST sin texto, HTTP 400
{ "error": "La tarea requiere un texto de hasta 120 caracteres y una prioridad válida" }

// DELETE de un ID inexistente, HTTP 404
{ "error": "Tarea no encontrada" }
```

Los errores no esperados se registran en el servidor y responden `500` con `{ "error": "Error interno del servidor" }`, sin exponer trazas al cliente.

## Pruebas

Desde `server/`, ejecuta:

```sh
npm test
```

Las pruebas levantan un servidor HTTP en un puerto efímero y comprueban el frontend en `/`, la entrega de su cliente de API, `GET`, validación de `POST`, edición/completado, reordenamiento, borrado correcto y `DELETE` de un ID inexistente. No requieren una base de datos ni un puerto fijo.

Para probar la API manualmente, importa [`server/postman/TaskFlow.postman_collection.json`](server/postman/TaskFlow.postman_collection.json) en Postman. Incluye una creación válida, un `POST` intencionalmente inválido sin texto y un `DELETE` para un ID inexistente; este último demuestra la respuesta `404`. También documenta edición/completado y borrado válido.

## Middlewares y flujo de petición

Express procesa las peticiones en el orden declarado en `server/src/index.js`:

1. `cors()` permite que un frontend estático en otro origen acceda al API.
2. `express.json()` convierte cuerpos JSON en `req.body`.
3. `/api/tasks` delega cada verbo y ruta al router de tareas.
4. El middleware final de cuatro argumentos centraliza los errores: traduce `NOT_FOUND` a `404`, rechaza JSON mal formado y órdenes inválidos como `400`, y registra fallos inesperados con `console.error` antes de responder `500` genérico.

Los controladores validan la entrada y traducen HTTP; los servicios contienen la lógica y mutan el array en memoria. El cliente concentra `fetch` y la interpretación de errores en `server/public/src/api/client.js`; `script.js` representa los estados de carga, éxito y fallo sin acceder directamente a almacenamiento local.

## Herramientas relacionadas

Consulta [`docs/backend-api.md`](docs/backend-api.md) para una introducción a Axios, Postman, Sentry y Swagger/OpenAPI, y cuándo son útiles en un proyecto de API.

## Licencia

MIT
