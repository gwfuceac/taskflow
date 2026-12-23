# Comparativa de asistentes de IA en TaskFlow

## 1. Introducción

TaskFlow es una aplicación de gestión de tareas desarrollada con HTML, CSS, JavaScript, Node.js y Express.

El objetivo de este ejercicio es integrar herramientas de inteligencia artificial en el flujo de desarrollo del proyecto, evaluar sus capacidades y analizar sus ventajas y limitaciones.

Las herramientas seleccionadas son:

- ChatGPT.
- Claude.
- Cursor.
- GitHub Copilot.

## 2. Objetivos de la comparativa

- Comprender conceptos técnicos.
- Detectar errores en código JavaScript.
- Generar funciones a partir de instrucciones en lenguaje natural.
- Refactorizar código existente.
- Mejorar la documentación.
- Comparar la productividad de diferentes asistentes.
- Evaluar la integración de IA en el editor de código.

## 3. Contexto del proyecto

TaskFlow permite gestionar tareas mediante una interfaz web y una API REST.

### Tecnologías

- HTML5.
- CSS3.
- JavaScript.
- Node.js.
- Express.
- npm.
- Git y GitHub.
- Postman.
- Visual Studio Code.

### Endpoints de la API

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | /api/tasks | Obtener todas las tareas |
| GET | /api/tasks/:id | Obtener una tarea |
| POST | /api/tasks | Crear una tarea |
| PUT | /api/tasks/:id | Actualizar una tarea |
| DELETE | /api/tasks/:id | Eliminar una tarea |

La arquitectura del servidor está organizada en rutas, controladores, servicios y configuración.

## 4. Configuración de los asistentes

### ChatGPT

Se utiliza para:

- Explicar conceptos de programación.
- Analizar errores.
- Generar funciones JavaScript.
- Diseñar soluciones.
- Crear documentación.
- Preparar pruebas.

### Claude

Se propone utilizar para:

- Obtener una segunda opinión sobre el código.
- Analizar funciones.
- Comparar explicaciones técnicas.
- Generar alternativas de implementación.

### Cursor

Cursor es un editor de código con herramientas de inteligencia artificial integradas.

Permite:

- Consultar el contexto del proyecto.
- Modificar código seleccionado.
- Realizar cambios en varios archivos.
- Refactorizar funciones.
- Trabajar con agentes.
- Integrar servidores MCP.

### GitHub Copilot

GitHub Copilot permite recibir sugerencias de código y asistencia dentro del editor.

Sus funcionalidades incluyen:

- Autocompletado.
- Chat contextual.
- Generación de funciones.
- Explicación de código.
- Generación de pruebas.
- Edición asistida.

La disponibilidad de algunas funcionalidades depende de la versión y del plan.

## 5. Metodología de evaluación

Para comparar ChatGPT y Claude se utilizarán los mismos prompts y fragmentos de código.

Se evaluarán los siguientes criterios:

| Criterio | Puntuación |
|---|---|
| Corrección técnica | 1-5 |
| Claridad de la explicación | 1-5 |
| Calidad del código | 1-5 |
| Facilidad de integración | 1-5 |
| Detección de errores | 1-5 |

La puntuación máxima será de 25 puntos.

## 6. Prueba 1: explicación de conceptos técnicos

### Prompt

Actúa como profesor de desarrollo web.

Explica qué es localStorage en JavaScript y cómo se puede utilizar en una aplicación de gestión de tareas.

Incluye ejemplos para guardar, recuperar y eliminar tareas.

Explica también las diferencias entre localStorage y una API REST.

### Resultado técnico de referencia

localStorage permite almacenar información en el navegador mediante pares clave-valor.

Los arrays y objetos se convierten en cadenas mediante JSON.stringify y se recuperan mediante JSON.parse.

```javascript
const tasks = [
  {
    id: 1,
    title: "Estudiar JavaScript",
    done: false
  }
];

localStorage.setItem("tasks", JSON.stringify(tasks));

const savedTasks = JSON.parse(
  localStorage.getItem("tasks") || "[]"
);

localStorage.removeItem("tasks");
```

### Conclusión

localStorage permite conservar información en el navegador entre sesiones.

Una API REST permite gestionar datos mediante peticiones HTTP a un servidor.

La elección depende de los requisitos de persistencia, acceso y sincronización de los datos.

## 7. Prueba 2: detección de errores

### Prompt

Analiza el siguiente código JavaScript.

Identifica los errores, explica por qué son problemas y propón una versión corregida sin librerías externas.

### Código con errores

```javascript
function filterTasks(tasks, status) {
  if (status = "pending") {
    return tasks.filter(task => task.done = false);
  }

  if (status === "done") {
    return tasks.filter(task => task.done === true);
  }

  return tasks;
}
```

### Errores identificados

1. Se utiliza una asignación en lugar de una comparación.
2. La función modifica accidentalmente la propiedad done.
3. No se valida que tasks sea un array.
4. No se controla explícitamente un estado desconocido.

### Código corregido

```javascript
/**
 * Filtra las tareas según su estado.
 *
 * @param {Array<Object>} tasks - Lista de tareas.
 * @param {"pending"|"done"|"all"} status - Estado.
 * @returns {Array<Object>} Tareas filtradas.
 */
function filterTasks(tasks, status = "all") {
  if (!Array.isArray(tasks)) {
    throw new TypeError("tasks debe ser un array");
  }

  switch (status) {
    case "pending":
      return tasks.filter(task => task.done === false);

    case "done":
      return tasks.filter(task => task.done === true);

    case "all":
      return [...tasks];

    default:
      throw new Error("Estado de filtro no válido");
  }
}
```

### Conclusión

La comparación estricta evita asignaciones accidentales.

Las funciones de filtrado deben devolver resultados sin modificar las tareas originales.

## 8. Prueba 3: generación de funciones

### Prompt

Genera una función JavaScript llamada searchTasks que reciba un array de tareas y un texto de búsqueda.

Cada tarea contiene id, title, done y priority.

La función debe:

- Buscar coincidencias en el título.
- Ignorar mayúsculas y minúsculas.
- Eliminar espacios sobrantes al principio y al final.
- Devolver todas las tareas si la búsqueda está vacía.
- No modificar el array original.
- Incluir documentación JSDoc.

### Resultado técnico de referencia

```javascript
/**
 * Busca tareas por coincidencia en su título.
 *
 * @param {Array<Object>} tasks - Lista de tareas.
 * @param {string} query - Texto de búsqueda.
 * @returns {Array<Object>} Tareas coincidentes.
 */
function searchTasks(tasks, query = "") {
  if (!Array.isArray(tasks)) {
    throw new TypeError("tasks debe ser un array");
  }

  const normalizedQuery = query.trim().toLowerCase();

  return tasks.filter(task =>
    String(task.title ?? "")
      .toLowerCase()
      .includes(normalizedQuery)
  );
}
```

### Conclusión

La IA facilita la generación de una primera implementación.

Es necesario revisar la validación de los parámetros, los casos límite y la compatibilidad con el proyecto.

## 9. Comparativa funcional

| Característica | ChatGPT | Claude | Cursor | Copilot |
|---|---|---|---|---|
| Explicaciones técnicas | Sí | Sí | Sí | Sí |
| Generación de código | Sí | Sí | Sí | Sí |
| Detección de errores | Sí | Sí | Sí | Sí |
| Documentación | Sí | Sí | Sí | Sí |
| Integración en editor | Según integración | Según integración | Sí | Sí |
| Autocompletado | Según integración | Según integración | Sí | Sí |
| Edición contextual | Según integración | Según integración | Sí | Sí |

## 10. Registro de resultados

| Prueba | ChatGPT | Claude |
|---|---|---|
| Explicación de localStorage | Ejemplo de referencia | Pendiente |
| Detección de errores | Ejemplo de referencia | Pendiente |
| Generación de funciones | Ejemplo de referencia | Pendiente |

### Evaluación final

| Criterio | ChatGPT | Claude |
|---|---|---|
| Corrección técnica | Pendiente | Pendiente |
| Claridad | Pendiente | Pendiente |
| Calidad del código | Pendiente | Pendiente |
| Integración | Pendiente | Pendiente |
| Detección de errores | Pendiente | Pendiente |
| Total sobre 25 | Pendiente | Pendiente |

Las puntuaciones se completarán después de realizar las pruebas con ambos asistentes.

## 11. Conclusión

ChatGPT y Claude permiten analizar problemas y generar propuestas de código.

Cursor y GitHub Copilot facilitan la incorporación de asistentes de IA al entorno de desarrollo.

La elección de una herramienta depende del tipo de tarea, la integración necesaria y los límites del plan disponible.

La revisión humana sigue siendo imprescindible para garantizar la calidad del código.
