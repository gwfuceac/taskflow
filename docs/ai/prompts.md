# Ingeniería de prompts aplicada a TaskFlow

## 1. Introducción

La ingeniería de prompts consiste en formular instrucciones claras y estructuradas para obtener respuestas útiles de los asistentes de inteligencia artificial.

En TaskFlow se utilizan prompts para:

- Comprender conceptos.
- Detectar errores.
- Generar funciones.
- Refactorizar código.
- Crear documentación.
- Implementar funcionalidades.
- Diseñar pruebas.

## 2. Estructura recomendada

Un prompt técnico debe incluir:

1. Rol del asistente.
2. Contexto del proyecto.
3. Objetivo.
4. Requisitos funcionales.
5. Restricciones.
6. Formato de respuesta.
7. Criterios de validación.

### Plantilla

```text
Actúa como [rol].

Contexto:
[Descripción del proyecto y tecnologías].

Objetivo:
[Problema que debe resolverse].

Requisitos:
- [Requisito 1].
- [Requisito 2].

Restricciones:
- No modificar funcionalidades existentes.
- No añadir dependencias innecesarias.
- Mantener el estilo del proyecto.

Entrega:
- Código propuesto.
- Explicación.
- Casos de prueba.
```

## 3. Prompt para explicar conceptos

Actúa como profesor de programación web.

Explica la arquitectura cliente-servidor utilizando TaskFlow como ejemplo.

Describe el papel de HTML, CSS, JavaScript, Node.js y Express.

Explica cómo se realiza una petición GET y una petición POST.

Incluye ejemplos sencillos y evita tecnicismos innecesarios.

## 4. Prompt para detectar errores

Actúa como desarrollador especializado en JavaScript.

Analiza el siguiente código de TaskFlow.

Identifica errores de sintaxis, lógica, validación y manipulación del DOM.

Para cada error indica:

- Ubicación.
- Causa.
- Consecuencia.
- Corrección.

No modifiques funcionalidades que no estén relacionadas con el problema.

## 5. Prompt para depurar el error loadPriorityFilter

Actúa como desarrollador frontend especializado en JavaScript.

Contexto:

TaskFlow utiliza index.html y script.js.

El navegador muestra el error:

```text
script.js:21 Uncaught ReferenceError:
loadPriorityFilter is not defined
```

Analiza las referencias a loadPriorityFilter.

Comprueba si la función:

- Existe.
- Está correctamente nombrada.
- Está dentro del ámbito adecuado.
- Se ejecuta después de su declaración cuando corresponde.
- Es necesaria para inicializar los filtros.

Propón una corrección mínima.

No elimines la funcionalidad de prioridad.

Explica cómo verificar que la creación de tareas vuelve a funcionar.

## 6. Prompt para generar funciones

Actúa como desarrollador JavaScript.

Genera una función filterTasks que reciba un array de tareas y un estado.

Cada tarea contiene:

```javascript
{
  id: 1,
  title: "Estudiar",
  done: false,
  priority: "high"
}
```

Estados admitidos:

- pending.
- done.
- all.

La función no debe modificar el array original.

Utiliza JavaScript sin librerías externas.

Añade JSDoc y ejemplos de uso.

## 7. Prompt para refactorización

Actúa como desarrollador senior de JavaScript.

Refactoriza las funciones de TaskFlow manteniendo su comportamiento.

Prioriza:

- Legibilidad.
- Responsabilidad única.
- Validaciones.
- Reutilización.
- Documentación JSDoc.
- Compatibilidad con la API existente.

No cambies las rutas de la API.

No introduzcas dependencias nuevas sin justificarlo.

Explica cada cambio y sus posibles efectos.

## 8. Few-shot prompting

El few-shot prompting consiste en proporcionar ejemplos de entrada y salida para que el asistente comprenda el comportamiento esperado.

### Ejemplo aplicado a TaskFlow

Genera una función filterByPriority.

La función recibe un array de tareas y una prioridad.

### Ejemplo 1

Entrada:

```javascript
[
  { id: 1, title: "Estudiar", priority: "high" },
  { id: 2, title: "Comprar", priority: "low" }
]
```

Prioridad:

```text
high
```

Salida esperada:

```javascript
[
  { id: 1, title: "Estudiar", priority: "high" }
]
```

### Ejemplo 2

Prioridad:

```text
all
```

Salida esperada:

Todas las tareas.

### Ejemplo 3

Prioridad:

```text
medium
```

Si no existen tareas de prioridad media, devolver un array vacío.

### Requisitos

- No modificar las tareas originales.
- No utilizar librerías externas.
- Documentar la función mediante JSDoc.
- Incluir pruebas para los tres ejemplos.

### Implementación de referencia

```javascript
/**
 * Filtra tareas según su prioridad.
 *
 * @param {Array<Object>} tasks - Lista de tareas.
 * @param {string} [priority="all"] - Prioridad.
 * @returns {Array<Object>} Tareas filtradas.
 */
function filterByPriority(tasks, priority = "all") {
  if (!Array.isArray(tasks)) {
    throw new TypeError("tasks debe ser un array");
  }

  if (priority === "all") {
    return [...tasks];
  }

  return tasks.filter(task => task.priority === priority);
}
```

### Conclusión

Proporcionar ejemplos concretos ayuda a reducir ambigüedades y facilita la generación de funciones que cumplen los requisitos.

## 9. Prompt para búsqueda de tareas

Actúa como desarrollador frontend.

Implementa una función searchTasks que reciba un array de tareas y una consulta.

Requisitos:

- Buscar coincidencias en el título.
- Ignorar mayúsculas y minúsculas.
- Eliminar espacios sobrantes.
- Devolver todas las tareas si la consulta está vacía.
- No modificar el array original.
- Incluir JSDoc.

Explica cómo integrar la función con un campo input de index.html.

## 10. Prompt para edición asistida

Actúa como desarrollador full stack.

Amplía TaskFlow para permitir editar el título y la prioridad de una tarea existente.

Utiliza el endpoint PUT /api/tasks/:id.

Requisitos:

- Permitir seleccionar una tarea.
- Mostrar sus datos actuales.
- Validar el título.
- Permitir cancelar.
- Guardar mediante la API.
- Actualizar la interfaz tras una respuesta correcta.
- Mostrar un mensaje si la petición falla.

Analiza primero el código existente.

No inventes nombres de funciones ni estructuras de datos.

Mantén las funcionalidades actuales.

## 11. Prompt para cambios en varios archivos

Actúa como agente de desarrollo.

Implementa filtros combinados de estado, prioridad y búsqueda en TaskFlow.

Archivos potencialmente afectados:

- index.html.
- script.js.
- style.css.

Antes de modificar el código:

1. Analiza las funciones existentes.
2. Identifica dependencias.
3. Presenta un plan.

Después:

1. Implementa los cambios mínimos necesarios.
2. Comprueba que los filtros funcionan conjuntamente.
3. Resume los archivos modificados.
4. Propón pruebas manuales.

## 12. Prompt para pruebas

Actúa como responsable de calidad.

Diseña casos de prueba para la gestión de tareas de TaskFlow.

Incluye:

- Creación.
- Edición.
- Eliminación.
- Cambio de estado.
- Filtrado.
- Búsqueda.
- Validación de títulos.
- Errores de comunicación con la API.

Para cada prueba indica entrada, pasos y resultado esperado.

## 13. Prompt para análisis contextual mediante MCP

Utiliza las herramientas MCP disponibles para consultar la documentación de TaskFlow.

Identifica los documentos relacionados con refactorización y pruebas.

Resume las recomendaciones.

No modifiques archivos.

Indica qué información procede de cada documento.

## 14. Prompt para revisión final

Actúa como revisor de código.

Revisa los cambios realizados en TaskFlow.

Comprueba:

- Errores de lógica.
- Validaciones.
- Funciones no definidas.
- Compatibilidad con la API.
- Duplicación.
- Documentación.
- Casos límite.
- Manejo de errores.

Clasifica los problemas según su importancia.

No afirmes que una prueba ha sido superada si no se ha ejecutado.

## 15. Experimento: sin IA y con IA

### Problema seleccionado

Implementar una búsqueda de tareas combinada con filtros de estado y prioridad.

### Enfoque sin IA

1. Analizar el código existente.
2. Diseñar la función de búsqueda.
3. Implementar el filtrado.
4. Añadir el campo de búsqueda.
5. Conectar los eventos.
6. Probar los casos límite.
7. Corregir errores.

### Enfoque con IA

1. Proporcionar contexto del proyecto.
2. Solicitar un plan.
3. Generar una propuesta de implementación.
4. Revisar el código.
5. Integrar los cambios.
6. Ejecutar pruebas.
7. Corregir errores.

### Criterios de comparación

| Criterio | Sin IA | Con IA |
|---|---|---|
| Tiempo empleado | Por medir | Por medir |
| Errores detectados | Por registrar | Por registrar |
| Claridad del código | Por evaluar | Por evaluar |
| Correcciones necesarias | Por registrar | Por registrar |
| Comprensión del código | Por evaluar | Por evaluar |

### Conclusión esperada

La IA puede reducir el tiempo dedicado a generar una primera implementación.

Sin embargo, la revisión, las pruebas y la comprensión del código siguen siendo necesarias.

Los resultados reales deben registrarse después de ejecutar ambos enfoques.
