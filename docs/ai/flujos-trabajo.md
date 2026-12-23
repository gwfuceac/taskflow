# Flujos de trabajo con IA en TaskFlow

## 1. Objetivo

Integrar asistentes de inteligencia artificial en el desarrollo de TaskFlow para facilitar la implementación de funcionalidades, la depuración, la refactorización y la documentación.

El desarrollador mantiene el control sobre los cambios y es responsable de comprobar su funcionamiento.

## 2. Herramientas utilizadas

- Visual Studio Code.
- Cursor.
- ChatGPT.
- Claude.
- GitHub Copilot.
- Git y GitHub.
- Postman.
- Node.js y npm.
- Servidores MCP.

## 3. Configuración de Cursor

### Apertura del proyecto

1. Instalar Cursor desde su página oficial.
2. Iniciar sesión con una cuenta.
3. Abrir la carpeta raíz del proyecto TaskFlow.
4. Explorar el árbol de archivos.
5. Abrir el terminal integrado.
6. Comprobar que Node.js y npm están disponibles.

### Comandos de comprobación

```powershell
node --version
npm --version
git status
```

### Iniciar el servidor

```powershell
npm run dev
```

Dirección de desarrollo:

http://localhost:3000

## 4. Chat contextual

El chat contextual permite solicitar explicaciones y modificaciones teniendo en cuenta los archivos del proyecto.

### Prompt utilizado como ejercicio

Actúa como desarrollador especializado en JavaScript y Node.js.

Analiza la estructura actual de TaskFlow.

Explica cómo se relacionan:

- server/src/index.js
- server/src/routes/task.routes.js
- Los controladores de tareas.
- Los servicios de tareas.
- script.js
- index.html

No modifiques ningún archivo todavía.

Identifica posibles inconsistencias entre el frontend y la API REST.

### Beneficios

- Comprensión de la arquitectura.
- Identificación de dependencias entre archivos.
- Detección de inconsistencias.
- Reducción de cambios innecesarios.
- Mejor planificación de las modificaciones.

## 5. Edición inline

La edición inline permite seleccionar código y solicitar una modificación localizada.

### Ejemplo práctico

Seleccionar una función de filtrado en script.js.

### Prompt

Refactoriza esta función para mejorar su legibilidad.

Mantén el comportamiento actual.

Evita modificar el array original.

Añade validaciones y documentación JSDoc.

No cambies los nombres utilizados por el resto del proyecto.

### Procedimiento

1. Seleccionar la función.
2. Abrir la edición asistida.
3. Introducir el prompt.
4. Revisar la propuesta.
5. Aceptar únicamente los cambios necesarios.
6. Ejecutar las pruebas.

## 6. Composer y agentes

Composer y las funciones de agente de Cursor permiten trabajar sobre varios archivos relacionados.

### Caso práctico

Implementar una búsqueda de tareas por título.

Archivos potencialmente afectados:

- index.html.
- script.js.
- style.css.
- Documentación correspondiente.

### Prompt

Implementa un buscador de tareas en TaskFlow.

Añade un campo de búsqueda en index.html.

Implementa la lógica de búsqueda en script.js.

Adapta style.css al diseño existente.

La búsqueda debe ignorar mayúsculas y minúsculas y combinarse con los filtros de estado y prioridad.

No modifiques la API ni elimines funcionalidades existentes.

Antes de realizar cambios, presenta un plan.

Después de implementarlo, resume los archivos modificados y las pruebas necesarias.

### Revisión de cambios

```powershell
git diff
git status
```

Verificar que no se han modificado archivos ajenos a la funcionalidad.

## 7. Atajos de teclado

Atajos habituales en Windows con la configuración predeterminada de Cursor y VS Code.

| Atajo | Función |
|---|---|
| Ctrl + P | Buscar y abrir archivos |
| Ctrl + Shift + P | Paleta de comandos |
| Ctrl + Shift + F | Buscar en el proyecto |
| Ctrl + F | Buscar en el archivo |
| Ctrl + H | Reemplazar |
| Ctrl + S | Guardar |
| Ctrl + ` | Abrir terminal |
| Ctrl + B | Mostrar u ocultar barra lateral |
| Ctrl + K | Edición inline en Cursor |
| Ctrl + L | Abrir chat en Cursor |
| Ctrl + Shift + I | Abrir agente o Composer, según versión |

Los atajos pueden variar según la versión y la configuración del editor.

## 8. Ejemplos de mejora de productividad

### Ejemplo 1: documentación

Sin asistencia de IA, el desarrollador debe redactar manualmente las explicaciones y los comentarios de cada función.

Con IA, se puede generar una primera propuesta de documentación JSDoc y revisarla posteriormente.

### Ejemplo 2: depuración

Sin asistencia de IA, el desarrollador debe localizar la causa de un error mediante el depurador y la documentación.

Con IA, se pueden analizar los mensajes de error y obtener hipótesis sobre su origen.

### Ejemplo 3: cambios en varios archivos

La implementación de una búsqueda requiere modificar el HTML, JavaScript y CSS.

Un agente contextual puede proponer cambios coordinados en los tres archivos.

El desarrollador debe revisar el resultado y comprobar su funcionamiento.

## 9. Refactorización de funciones

### Objetivos

- Mejorar la legibilidad.
- Evitar duplicación.
- Validar entradas.
- Mantener la compatibilidad.
- Incorporar JSDoc.
- Facilitar las pruebas.

### Ejemplo de refactorización

```javascript
/**
 * Filtra tareas según su estado.
 *
 * @param {Array<Object>} tasks - Tareas disponibles.
 * @param {"all"|"pending"|"done"} [status="all"]
 * @returns {Array<Object>} Tareas filtradas.
 * @throws {TypeError} Si tasks no es un array.
 * @throws {Error} Si el estado no es válido.
 */
function filterTasks(tasks, status = "all") {
  if (!Array.isArray(tasks)) {
    throw new TypeError("Se esperaba un array de tareas");
  }

  switch (status) {
    case "all":
      return [...tasks];

    case "pending":
      return tasks.filter(task => task.done === false);

    case "done":
      return tasks.filter(task => task.done === true);

    default:
      throw new Error("Estado no válido");
  }
}
```

Esta función es un ejemplo de referencia. Antes de integrarla debe comprobarse cómo se representan los estados en el proyecto.

## 10. Validación de tareas en la API

El controlador de creación de tareas debe comprobar que el título sea válido.

### Propuesta de validación

```javascript
const { title } = req.body ?? {};

if (typeof title !== "string" || !title.trim()) {
  return res.status(400).json({
    success: false,
    message: "El título es obligatorio"
  });
}
```

Esta validación evita aceptar títulos vacíos, valores que no sean cadenas o cuerpos de petición ausentes.

La creación de la tarea debe continuar utilizando el servicio existente.

## 11. Pruebas con Postman

### Petición GET

```http
GET http://localhost:3000/api/tasks
```

Objetivo: comprobar que la API devuelve la lista de tareas.

### Petición POST

```http
POST http://localhost:3000/api/tasks
```

Body JSON:

```json
{
  "title": "Documentar integración de IA"
}
```

### Resultados observados durante el desarrollo

- Una petición sin título devolvió 400 Bad Request.
- La respuesta indicó que el título es obligatorio.
- Una petición con un título válido devolvió 201 Created.

### Petición PUT

```http
PUT http://localhost:3000/api/tasks/:id
```

Objetivo: comprobar la edición de una tarea existente.

### Petición DELETE

```http
DELETE http://localhost:3000/api/tasks/:id
```

Objetivo: comprobar la eliminación de una tarea existente.

Sustituir :id por el identificador real de una tarea.

## 12. Servidores MCP

MCP significa Model Context Protocol.

Es un protocolo que permite conectar asistentes de IA con herramientas y fuentes de información externas.

En TaskFlow se propone utilizar un servidor MCP de sistema de archivos para consultar la documentación del repositorio.

### Objetivos

- Consultar archivos del proyecto.
- Analizar documentación.
- Identificar funciones existentes.
- Obtener contexto antes de realizar cambios.

### Configuración orientativa en Cursor

Crear o editar el archivo:

```text
.cursor/mcp.json
```

Ejemplo de configuración para un servidor de sistema de archivos:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:\\Proyectos CEAC\\GitHub\\ceac\\docs"
      ]
    }
  }
}
```

La configuración concede acceso a la carpeta docs.

Se debe verificar la procedencia y versión del paquete antes de ejecutarlo.

Para analizar otros archivos será necesario autorizar expresamente las rutas correspondientes.

No se deben proporcionar archivos .env, contraseñas ni tokens.

### Comprobación

1. Guardar la configuración.
2. Abrir la configuración MCP de Cursor.
3. Comprobar que el servidor está conectado.
4. Revisar las herramientas y permisos disponibles.
5. Realizar una consulta de lectura.

### Consulta contextual 1

Utiliza el servidor MCP para leer los documentos de docs/ai.

Resume las herramientas de IA utilizadas y señala qué pruebas quedan pendientes.

No modifiques archivos.

### Consulta contextual 2

Analiza los prompts documentados en docs/ai/prompts.md.

Identifica cuáles se pueden reutilizar para refactorizar TaskFlow.

### Consulta contextual 3

Compara las recomendaciones de comparativas.md con el flujo de trabajo descrito en este documento.

Detecta inconsistencias y propone correcciones.

### Estado de la prueba

Pendiente de verificar la conexión MCP y registrar los resultados reales.

## 13. Flujo de desarrollo asistido

1. Identificar una necesidad.
2. Crear una rama de Git.
3. Solicitar a la IA un análisis.
4. Revisar el plan propuesto.
5. Implementar los cambios.
6. Revisar el código generado.
7. Ejecutar el proyecto.
8. Probar la API con Postman.
9. Comprobar el navegador.
10. Documentar los resultados.
11. Realizar un commit.

## 14. GitHub Copilot

GitHub Copilot se integra en Visual Studio Code mediante su extensión oficial.

### Procedimiento

1. Abrir la sección de extensiones.
2. Buscar GitHub Copilot.
3. Instalar la extensión oficial.
4. Iniciar sesión con GitHub.
5. Abrir TaskFlow.
6. Probar el autocompletado.
7. Probar el chat.
8. Comparar la experiencia con Cursor.

La disponibilidad y los límites dependen del plan de la cuenta.

### Experimento propuesto

Implementar la función searchTasks utilizando primero Cursor y después GitHub Copilot.

Utilizar el mismo requisito funcional y partir de la misma versión del código.

Comparar:

- Tiempo de implementación.
- Calidad del código.
- Número de correcciones.
- Facilidad de integración.
- Claridad de las sugerencias.
- Límites de uso observados.

## 15. Control de cambios

### Comandos habituales

```powershell
git status
git diff
git add docs/ai
git commit -m "docs: documentar flujos de trabajo con IA"
```

Para los cambios funcionales, revisar y añadir los archivos correspondientes antes del commit.

No incluir node_modules ni archivos .env en el repositorio.
