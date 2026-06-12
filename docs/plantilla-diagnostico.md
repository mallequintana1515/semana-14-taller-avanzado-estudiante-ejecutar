# Plantilla de diagnostico inicial

Completa esta plantilla antes de modificar el codigo.

## 1. Datos del estudiante

- Nombre: Doralba Franco
- Grupo: yesica mallerly
- Fecha: [Fecha]
- Modalidad: Individual

## 2. Primera revision del sitio

Responde con tus palabras.

### Usabilidad

1. Que parte de la pagina te parece confusa?
   - El botón principal decía `Click aqui`, lo que no explica qué acción realiza.
2. Que boton o texto deberia ser mas claro?
   - El botón de diagnóstico rápido y los mensajes del formulario deben ser más específicos.
3. El formulario se entiende facilmente? Explica.
   - El formulario tiene campos claros, pero faltan labels completos y ayuda contextual para el correo y el teléfono.

### Accesibilidad

1. Las imagenes tienen texto alternativo?
   - No, la imagen principal no tenía `alt`.
2. Los campos del formulario tienen etiquetas claras?
   - Algunos no tenían `label` asociados correctamente, y el correo no tenía etiqueta visible.
3. El contraste de los textos permite leer sin dificultad?
   - El texto de introducción tenía contraste bajo y era difícil de leer en algunas pantallas.
4. Los mensajes de error son claros?
   - No, los mensajes eran muy generales y no especificaban el problema real.

### Diseno y estructura

1. La pagina esta organizada por secciones claras?
   - Sí, pero la jerarquía de títulos y el estilo de los bloques podían mejorarse.
2. Se ve bien en celular?
   - En general sí, pero hay que revisar el tamaño de los textos y el diseño de las tarjetas.
3. Hay elementos visuales desordenados?
   - No; la página está ordenada, pero el contraste y el espaciado necesitan ajustes.

### JavaScript y consola

1. Que ocurre cuando haces clic en el boton `Click aqui`?
   - Aparece un error en la consola porque la función `mostrarDiagnosticoRapido()` no existe.
2. Aparece algun error en la consola?
   - Sí, el error del botón de diagnóstico.
3. Que archivo crees que debes revisar para corregirlo?
   - `src/main.js`

## 3. Capturas iniciales

Agrega aqui los nombres de tus capturas guardadas en `evidencias/`.

- Captura 1: antes-cambios.png
- Captura 2: antes-formulario.png
- Captura 3: antes-consola.png

## 4. Problemas encontrados

| Numero | Problema encontrado | Archivo relacionado | Prioridad |
|---|---|---|---|
| 1 | Botón con texto poco claro. | `index.html` | Alta |
| 2 | Imagen principal sin `alt`. | `index.html` | Alta |
| 3 | Labels de formulario mal asociados y sin ayudas. | `index.html` | Alta |
| 4 | Error de consola por función inexistente. | `src/main.js` | Alta |
| 5 | Validación débil de teléfono y checkbox no validado. | `src/main.js` | Alta |
