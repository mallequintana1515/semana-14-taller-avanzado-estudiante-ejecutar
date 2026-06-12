# Informe de entrega - Semana 14

## 1. Datos generales

- Nombre del estudiante: Doralba Franco
- Grupo: yesica mallerly
- Fecha: [Fecha]
- Nombre del proyecto: Feria Rural Digital

## 2. Librerias instaladas

Marca las librerias que usaste despues de ejecutar `npm install`.

- [x] Vite
- [x] Bootstrap
- [x] Bootstrap Icons
- [x] Chart.js

## 3. Cambios realizados

| Numero | Problema inicial | Cambio aplicado | Archivo modificado | Tipo de mejora |
|---|---|---|---|---|
| 1 | Botón sin texto claro y sin tipo. | Reemplazado por `Ver diagnóstico rápido` con `type="button"`. | `index.html` | Usabilidad / Accesibilidad |
| 2 | Imagen principal sin atributo `alt`. | Agregado texto alternativo descriptivo. | `index.html` | Accesibilidad |
| 3 | Campos de formulario sin labels asociados ni ayudas. | Añadidos `label for`, `required`, `aria-describedby` y textos de ayuda. | `index.html` | Accesibilidad / Usabilidad |
| 4 | Contenedor de mensajes sin `aria-live`. | Agregado `role="status" aria-live="polite"`. | `index.html` | Accesibilidad |
| 5 | Error en consola por función inexistente. | Creada función `mostrarDiagnosticoRapido()` y enlazada correctamente. | `src/main.js` | JS |
| 6 | Validación débil de correo, teléfono y términos. | Añadida validación de email, teléfono y checkbox. | `src/main.js` | JS |
| 7 | Contraste bajo y CSS repetido en hover. | Mejorado color del texto y unificado transiciones hover. | `src/styles.css` | CSS / Optimizacion |
| 8 | Falta de meta description y estructura de formulario más clara. | Agregado meta description y mensajes informativos en formulario. | `index.html` | SEO / Usabilidad |

## 4. Pruebas realizadas

- [x] Ejecute el proyecto con `npm run dev`.
- [x] Revise la pagina en el navegador.
- [x] Probe el formulario con datos vacios.
- [x] Probe el formulario con telefono incorrecto.
- [x] Probe el formulario con telefono de 10 digitos.
- [x] Revise la consola del navegador.
- [x] Ejecute `npm run check`.
- [x] Revise la pagina en vista movil.

## 5. Evidencias

Indica el nombre de las capturas guardadas en la carpeta `evidencias/`.

| Evidencia | Nombre del archivo |
|---|---|
| Antes de los cambios | antes-cambios.png |
| Despues de los cambios | despues-cambios.png |
| Consola sin errores | consola-sin-errores.png |
| Resultado de `npm run check` | resultado-check.png |
| Vista movil | vista-movil.png |

## 6. Recursos consultados

| Recurso consultado | Que aprendiste |
|---|---|
| MDN Web Docs - Uso de `label` en formularios | Asociar `label` con `for` mejora la accesibilidad y lectura en pantalla. |
| Documentación de Chart.js | Confirmé que el gráfico debe tener `aria-label` y ser responsive. |

## 7. Reflexion final

1. Lo más difícil fue identificar todos los problemas de accesibilidad simultáneamente y asegurarme de que el formulario validara correctamente sin romper la experiencia de usuario.
2. Aprendí que la accesibilidad no es solo agregar atributos; también implica clarificar el contenido, mejorar el contraste y facilitar la interacción con el teclado y lectores de pantalla.
3. Porque una página puede funcionar técnicamente, pero si un usuario no entiende qué hacer o no puede usarla, entonces no cumple su propósito.
4. Con más tiempo, agregaría mensajes de validación en línea, soporte de teclado completo para el menú responsive y mejoras de diseño visual para las tarjetas de información.