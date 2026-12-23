# Reflexiones sobre el uso de IA en TaskFlow

## 1. Introducción

La incorporación de herramientas de inteligencia artificial al desarrollo de TaskFlow permite explorar nuevas formas de programar, documentar, depurar y mantener una aplicación web.

El objetivo no es sustituir al desarrollador, sino utilizar la IA como apoyo para mejorar la productividad y facilitar el aprendizaje.

## 2. Aprendizajes técnicos

Durante el desarrollo de TaskFlow se han trabajado los siguientes conceptos:

- Manipulación del DOM.
- Funciones JavaScript.
- Arrays y objetos.
- Persistencia local.
- API REST.
- Node.js y Express.
- Rutas, controladores y servicios.
- Validación de datos.
- Pruebas con Postman.
- Gestión de dependencias npm.
- Control de versiones.
- Documentación JSDoc.
- Ingeniería de prompts.
- Integración de herramientas de IA.

La IA facilita la explicación de estos conceptos mediante ejemplos adaptados al proyecto.

## 3. Caso práctico: error de inicialización del frontend

Durante el desarrollo apareció el siguiente error:

```text
Uncaught ReferenceError:
loadPriorityFilter is not defined
```

El error se produjo durante la inicialización de script.js.

La aplicación mostraba la página, pero algunas funcionalidades no respondían correctamente.

Este caso demuestra que un error en una función de inicialización puede interrumpir la ejecución del resto del código.

### Estrategia de depuración

1. Localizar la línea indicada.
2. Buscar la declaración de la función.
3. Comprobar el nombre utilizado.
4. Revisar su ámbito.
5. Corregir la referencia.
6. Volver a probar la interfaz.

La IA puede ayudar a identificar estas causas, pero la solución debe comprobarse en el código real.

## 4. Caso práctico: validación de la API

Durante las pruebas con Postman, una petición POST sin título devolvió:

```text
400 Bad Request
```

La API respondió con el mensaje:

```text
El título es obligatorio
```

Después de proporcionar un título válido, la petición devolvió:

```text
201 Created
```

Esta prueba permite comprobar que la validación del controlador rechaza entradas incorrectas y acepta peticiones válidas.

También demuestra la importancia de probar la API de manera independiente del frontend.

## 5. Beneficios de la IA

### Productividad

La generación de ejemplos, funciones y documentación puede acelerar las primeras fases de implementación.

### Aprendizaje

Los asistentes permiten solicitar explicaciones adaptadas al nivel del desarrollador.

### Depuración

La IA puede ayudar a interpretar mensajes de error y proponer posibles causas.

### Refactorización

Permite identificar duplicaciones, mejorar nombres y separar responsabilidades.

### Documentación

Facilita la generación de comentarios JSDoc, archivos Markdown y explicaciones técnicas.

### Exploración de alternativas

Permite comparar diferentes soluciones antes de tomar una decisión.

## 6. Riesgos y limitaciones

### Código incorrecto

La IA puede generar código que parece correcto, pero contiene errores o no es compatible con el proyecto.

### Falta de contexto

Si el asistente no conoce todos los archivos relevantes, puede proponer funciones o rutas que no existen.

### Dependencia excesiva

Aceptar cambios sin comprenderlos puede dificultar el aprendizaje y el mantenimiento.

### Privacidad

No deben compartirse contraseñas, tokens, claves privadas ni el contenido de archivos .env.

### Cambios innecesarios

Los agentes pueden modificar más archivos de los necesarios si las instrucciones no delimitan correctamente el alcance.

### Dependencias

La IA puede recomendar librerías innecesarias o versiones incompatibles.

Las dependencias deben revisarse antes de instalarlas.

## 7. Medidas para reducir los riesgos

- Revisar siempre el código generado.
- Solicitar cambios pequeños y concretos.
- Utilizar Git antes de refactorizaciones importantes.
- Comprobar los diffs.
- Ejecutar pruebas manuales y automatizadas cuando existan.
- Validar las entradas del usuario.
- No compartir secretos.
- Limitar los permisos de los servidores MCP.
- Mantener las dependencias actualizadas.
- Verificar las respuestas con documentación oficial.

## 8. Comparación de enfoques

### Desarrollo sin IA

#### Ventajas

- Mayor control directo sobre cada decisión.
- Práctica de razonamiento y programación.
- Menor dependencia de herramientas externas.

#### Inconvenientes

- Mayor tiempo para buscar ejemplos.
- Más esfuerzo para documentar funciones.
- Depuración potencialmente más lenta.

### Desarrollo con IA

#### Ventajas

- Generación rápida de propuestas.
- Explicaciones inmediatas.
- Ayuda para detectar errores.
- Posibilidad de automatizar tareas repetitivas.

#### Inconvenientes

- Necesidad de revisar resultados.
- Posibilidad de respuestas incorrectas.
- Riesgo de aceptar cambios innecesarios.
- Límites de uso según la herramienta y el plan.

## 9. Cursor frente a GitHub Copilot

Cursor permite trabajar con un editor orientado a la integración de asistentes de IA y cambios contextuales.

GitHub Copilot permite incorporar sugerencias y asistencia dentro del entorno habitual de desarrollo.

La comparación práctica debe realizarse utilizando el mismo problema y la misma versión inicial del proyecto.

### Criterios de evaluación

- Autocompletado.
- Comprensión del repositorio.
- Edición de varios archivos.
- Facilidad de uso.
- Calidad de las propuestas.
- Límites del plan gratuito.
- Tiempo de implementación.

### Registro del experimento

Funcionalidad evaluada: búsqueda de tareas.

| Criterio | Cursor | GitHub Copilot |
|---|---|---|
| Facilidad de instalación | Pendiente | Pendiente |
| Autocompletado | Pendiente | Pendiente |
| Chat contextual | Pendiente | Pendiente |
| Cambios en varios archivos | Pendiente | Pendiente |
| Calidad de las sugerencias | Pendiente | Pendiente |
| Tiempo de implementación | Pendiente | Pendiente |

La valoración definitiva queda pendiente de completar el experimento.

## 10. Reflexión sobre MCP

MCP permite proporcionar a los asistentes acceso controlado a herramientas y fuentes de información.

En TaskFlow puede resultar útil para consultar documentación y obtener contexto del repositorio.

Su uso requiere prestar atención a los permisos concedidos y evitar el acceso innecesario a archivos sensibles.

El asistente debe disponer únicamente de los permisos necesarios para realizar la tarea.

## 11. Mejoras propuestas para TaskFlow

- Corregir errores de inicialización del frontend.
- Mejorar las validaciones.
- Documentar funciones mediante JSDoc.
- Implementar búsqueda de tareas.
- Combinar filtros de estado y prioridad.
- Facilitar la edición de tareas.
- Mejorar los mensajes de error.
- Añadir pruebas automatizadas.
- Mantener actualizada la documentación.

## 12. Conclusión final

La inteligencia artificial es una herramienta útil para complementar el desarrollo de software.

Su principal ventaja es facilitar la generación de propuestas, la explicación de conceptos y la resolución inicial de problemas.

Sin embargo, la calidad final del proyecto depende de la revisión humana, la comprensión del código y la ejecución de pruebas.

La experiencia con TaskFlow permite aplicar estas herramientas a situaciones reales de desarrollo, desde la validación de una petición HTTP hasta la refactorización de funciones y la documentación del repositorio.

El objetivo futuro es integrar la IA de manera responsable, utilizando prompts precisos, control de versiones y validaciones continuas.


