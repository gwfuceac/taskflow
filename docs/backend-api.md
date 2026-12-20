# Herramientas del backend y del API

Esta nota describe herramientas habituales al desarrollar, consumir y operar una API. No son dependencias obligatorias de TaskFlow: el cliente de este laboratorio usa `fetch`, las pruebas usan `node:test` y la colección Postman permite validar el contrato manualmente.

## Axios

Axios es una biblioteca de cliente HTTP para JavaScript que funciona en navegadores y Node.js. Ofrece una API basada en promesas, interceptores para solicitudes/respuestas, serialización JSON y normalización de errores HTTP. Puede ser conveniente en aplicaciones con necesidades de cliente compartidas o interceptores comunes.

TaskFlow usa la API nativa `fetch`, suficiente para este cliente pequeño y sin dependencias adicionales. A diferencia de Axios, `fetch` no rechaza automáticamente la promesa por respuestas HTTP como `400` o `500`; el cliente debe inspeccionar `response.ok` y construir el error, como hace `src/api/client.js`.

## Postman

Postman permite enviar solicitudes HTTP, inspeccionar cabeceras, cuerpos y códigos de respuesta, y agruparlas en colecciones reutilizables. Se usa para verificar tanto los recorridos válidos como los errores del contrato sin depender de la interfaz gráfica.

La colección `server/postman/TaskFlow.postman_collection.json` incluye:

- `POST` válido para crear una tarea.
- `POST` sin `text`, que debe devolver `400`.
- `DELETE` de un ID inexistente, que debe devolver `404`.
- Solicitudes para consultar, actualizar/completar y borrar tareas.

La colección puede importarse en Postman; si se cambia el puerto, modifica la variable `baseUrl`.

## Sentry

Sentry es una plataforma de observabilidad de errores y rendimiento. Sus SDK pueden registrar excepciones, contexto de solicitudes y trazas de rendimiento en servicios backend y aplicaciones frontend. Los equipos la usan para detectar fallos en producción, agrupar errores similares y diagnosticar regresiones.

No se integra Sentry en este ejercicio: la API registra errores inesperados en el servidor y oculta sus detalles en la respuesta HTTP. En una aplicación real, cualquier telemetría debe configurarse con cuidado para no enviar secretos ni datos personales innecesarios.

## Swagger y OpenAPI

OpenAPI es una especificación legible por máquina para describir rutas, parámetros, cuerpos, respuestas y autenticación de un API HTTP. Swagger es el conjunto de herramientas asociado a esa especificación; por ejemplo, Swagger UI presenta la documentación en una interfaz navegable y permite probar operaciones.

Un documento OpenAPI ayuda a mantener alineados frontend, backend, pruebas y documentación. Este laboratorio describe el contrato en el README y en la colección Postman, pero no añade una especificación OpenAPI ni Swagger UI para mantener pequeño el alcance.
