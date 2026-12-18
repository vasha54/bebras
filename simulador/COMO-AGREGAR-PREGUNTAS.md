# Cómo agregar preguntas al simulador

Esta guía explica cómo crear preguntas nuevas para el simulador Bebras Cuba, probarlas y publicarlas para que las vean todos los estudiantes.

Hay dos caminos:

- **Editor (recomendado):** abres `editor.html`, creas la pregunta y exportas los archivos que se publican.
- **Edición manual:** escribes la pregunta directamente en el archivo de `data/questions-custom/` que corresponde a sus categorías.

Antes de empezar, una idea clave: el editor guarda las preguntas **solo en el navegador actual**. Para que lleguen a todos, hay que exportarlas y publicar los archivos generados en la carpeta del repositorio.

---

## 1. Dónde vive cada cosa

| Archivo | Qué contiene | ¿Se edita a mano? |
|---------|--------------|-------------------|
| `data/questions.js` | Banco base de 36 preguntas originales | **No.** El validador exige exactamente 36 preguntas con ids `sp-01`…`sn-06`. |
| `data/questions-custom/` | Preguntas nuevas publicadas, en un archivo `.js` por combinación exacta de categorías | Sí, o se reemplazan con los archivos que exporta el editor. |
| `data/categories.js` | Las seis categorías y sus ids | Solo si cambian las categorías del concurso. |
| `editor.html` | Editor local de preguntas | No. |
| `tools/validate-questions.js` | Validador del banco y de la carpeta publicada | No. |

Las preguntas nuevas **siempre** van a algún archivo dentro de `data/questions-custom/`. No las agregues al banco base: romperías las comprobaciones de cantidad, distribución e identificadores.

### Categorías disponibles

| Categoría | id para usar en `categories` | Grados |
|-----------|------------------------------|--------|
| SuperPeques | `superpeques` | 1.º y 2.º |
| Peques | `peques` | 3.º y 4.º |
| Benjamín | `benjamin` | 5.º y 6.º |
| Cadetes | `cadetes` | 7.º y 8.º |
| Junior | `junior` | 9.º, 10.º y ETP |
| Senior | `senior` | 11.º, 12.º y ETP |

Una pregunta puede pertenecer a **varias categorías**. En ese caso aparece en el banco de todas ellas.

### Organización de los archivos

Cada archivo `.js` de `data/questions-custom/` agrupa las preguntas con una combinación exacta de categorías. El nombre del archivo se forma con los ids de categoría en el orden canónico (`superpeques`, `peques`, `benjamin`, `cadetes`, `junior`, `senior`):

| Combinación de categorías | Archivo |
|---------------------------|---------|
| Una sola categoría | `superpeques.js`, `peques.js`, `benjamin.js`, `cadetes.js`, `junior.js` o `senior.js`. |
| Varias categorías | Los ids unidos con guiones en orden canónico: por ejemplo, `superpeques-peques.js`, `cadetes-junior.js` o `cadetes-junior-senior.js`. |
| Las seis categorías | `all.js`. |

Todas las preguntas de un archivo deben tener **exactamente** el conjunto de categorías del nombre. El validador comprueba esta correspondencia y exige que los nombres usen ids válidos, sin repeticiones y en orden canónico.

---

## 2. Ruta rápida con el editor

### Paso 1: abrir el editor

Abre `simulador/editor.html` en el navegador. Puedes hacerlo de dos formas:

- Directamente con doble clic sobre el archivo (`file://`).
- Con un servidor local, por ejemplo:

```bash
cd /ruta/al/repositorio
python3 -m http.server 8000
```

y luego visita `http://localhost:8000/simulador/editor.html`.

### Paso 2: completar el formulario

Campos del formulario:

| Campo | Obligatorio | Qué poner |
|-------|-------------|-----------|
| Título | Sí | Nombre corto y descriptivo. Ej.: «La pulsera de dos colores». |
| Enunciado | Sí | La pregunta completa, con todo lo necesario para responder. |
| Categorías | Sí | Una o más. Marca al menos una casilla. |
| Dificultad | Sí | Fácil (1), Media (2) o Difícil (3). |
| Tipo | Sí | «Una respuesta» (`single`) o «Varias respuestas» (`multiple`). |
| Opciones | Sí | Entre 2 y 6. Marca la correcta o las correctas. |
| Explicación | Sí | Se muestra al revisar. Explica por qué la respuesta es correcta. |
| Diagrama de texto | No | Tableros, secuencias o emojis. Se muestra en monoespaciado y conserva espacios y saltos de línea. |
| Imagen o PDF | No | Recurso de apoyo. Se explica más abajo. |
| Fuente | No | Crédito o procedencia. Recomendado: `Equipo Bebras Cuba · Pregunta de entrenamiento`. |
| Mezclar opciones | No | Activado por defecto. Desactívalo solo si el orden de las opciones es significativo. |

Consejos de contenido:

- En preguntas de **varias respuestas**, el enunciado debe dejar claro que hay más de una correcta. La interfaz ya muestra «Selecciona todas las opciones correctas», pero ayuda que el texto lo confirme.
- No uses opciones como «Todas las anteriores» si vas a mezclar opciones; en ese caso desactiva **Mezclar opciones**.
- Cuida que la respuesta correcta sea **la única defendible**. Evita órdenes de pasos donde dos secuencias sean válidas o enunciados ambiguos.
- En preguntas de orden, usa dependencias reales: si un paso exige que otro haya ocurrido antes, el orden incorrecto debe ser imposible, no solo menos natural.
- La explicación debe ser útil para aprender: di por qué la correcta lo es y, si aporta, por qué las otras no.

### Paso 3: guardar y probar en el navegador

Pulsa **Guardar pregunta**. La pregunta queda en la lista de preguntas locales y aparece en el simulador de ese mismo navegador al recargar la página, sin publicar nada.

Para probarla:

1. Abre `simulador/index.html` en el mismo navegador.
2. Elige la categoría y verifica que el total de preguntas aumentó.
3. Inicia una simulación y comprueba que la pregunta se muestra bien, que la corrección es la esperada y que la explicación aparece en la revisión.

Las preguntas locales se guardan en `localStorage`, bajo la clave `bebras.sim.customQuestions.v1`. Si borras los datos del sitio, se pierden; por eso conviene exportar una copia.

### Paso 4: exportar para publicar

Pulsa **Exportar para publicar (.js)**. Se descarga un archivo `.js` por cada combinación exacta de categorías presente en las preguntas locales del editor en ese momento. Cada archivo contiene **todas** las preguntas locales de esa combinación, sin repetirlas en otros archivos, y se llama según sus categorías (por ejemplo, `peques.js`, `superpeques-peques.js` o `all.js`).

También puedes usar:

- **Exportar copia (.json):** respaldo editable para volver a importar en otro navegador o equipo.
- **Importar:** carga un `.json` exportado antes. Si un id ya existe, la pregunta se actualiza; las inválidas se rechazan.

Guarda esa copia `.json` si vas a seguir editando las preguntas: el editor no puede importar el `.js` publicado.

### Paso 5: publicar en el repositorio

1. Copia los archivos descargados en `simulador/data/questions-custom/`, reemplazando los archivos correspondientes. Si aparece una combinación que aún no existe en la carpeta, crea el archivo nuevo y regístralo como se explica en la sección 3.
2. Valida:

```bash
node simulador/tools/validate-questions.js
```

3. Si la validación es correcta, haz commit y push:

```bash
git add simulador/data/questions-custom
git commit -m "Add custom Bebras questions"
git push
```

Si publicas con GitHub Pages, la actualización aparece al recargar con conexión. El service worker usa red primero y caché como respaldo: los estudiantes que estén en línea reciben el banco nuevo; sin conexión, siguen viendo la última versión que visitaron.

---

## 3. Ruta manual: editar un archivo de `questions-custom/`

Elige el archivo según las categorías de la pregunta y ábrelo dentro de `data/questions-custom/`. Por ejemplo, una pregunta solo de Peques va en `simulador/data/questions-custom/peques.js`; una de SuperPeques y Peques va en `simulador/data/questions-custom/superpeques-peques.js`; una de las seis categorías va en `simulador/data/questions-custom/all.js`.

Cada archivo debe mantener esta estructura:

```js
/* Custom question bank for categories: peques. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      id: "extra-peques-01",
      categories: ["peques"],
      difficulty: 1,
      title: "La pulsera de dos colores",
      prompt: "La pulsera sigue un patrón. ¿Qué color va en la última cuenta?",
      visual: "🔴 🔵 🔴 🔵 🔴 ?",
      type: "single",
      options: [
        { text: "Azul", correct: true },
        { text: "Rojo", correct: false },
        { text: "Verde", correct: false }
      ],
      explanation: "El patrón alterna rojo y azul. Después de un rojo viene un azul.",
      source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
      shuffleOptions: true
    }
  ]
);
```

Puedes incluir varias preguntas dentro del mismo `push`, separadas por comas. No cambies la línea del `push`: es la que agrega las preguntas al banco que carga la aplicación. Todas las preguntas del archivo deben tener exactamente el conjunto de categorías indicado por su nombre: en `peques.js`, por ejemplo, todas deben tener `["peques"]`. Si una pregunta pertenece a varias categorías, va en el archivo de esa combinación exacta.

### Combinaciones nuevas

Si la pregunta usa una combinación de categorías que todavía no tiene archivo en `data/questions-custom/`:

1. Crea el archivo con el nombre en orden canónico. Por ejemplo, para SuperPeques y Benjamín: `data/questions-custom/superpeques-benjamin.js`. Para las seis categorías, el archivo es `data/questions-custom/all.js`.
2. Escribe la estructura de `push` de arriba con todas las preguntas de esa combinación.
3. Agrega la etiqueta `<script>` en `index.html` y `editor.html`, junto a las demás etiquetas de `data/questions-custom/`:

```html
<script src="data/questions-custom/superpeques-benjamin.js"></script>
```

4. Agrega la ruta a `CORE_ASSETS` en `sw.js`:

```js
"./data/questions-custom/superpeques-benjamin.js",
```

> La vista principal muestra la versión definida en `data/version.js`. Si el cambio es significativo, actualiza allí `BEBRAS_APP_VERSION`; el service worker usa ese mismo valor para su caché y los navegadores renovarán la copia sin conexión.

5. Ejecuta `node simulador/tools/validate-questions.js` y corrige cualquier error antes de publicar.

### Ejemplo de pregunta de varias respuestas

```js
/* Custom question bank for categories: benjamin. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      id: "extra-benjamin-01",
      categories: ["benjamin"],
      difficulty: 3,
      title: "Interruptores en serie",
      prompt: "Dos interruptores están en serie: la bombilla solo enciende si ambos están cerrados. ¿Qué afirmaciones son verdaderas?",
      type: "multiple",
      options: [
        { text: "Si un interruptor se abre, la bombilla se apaga.", correct: true },
        { text: "Si ambos están cerrados, la bombilla puede encender.", correct: true },
        { text: "Los interruptores están conectados uno tras otro.", correct: true },
        { text: "La bombilla enciende si solo uno está cerrado.", correct: false },
        { text: "Abrir un interruptor no cambia el circuito.", correct: false }
      ],
      explanation: "En serie, la corriente debe pasar por los dos interruptores. Si uno se abre, el circuito se interrumpe; solo con ambos cerrados puede encender.",
      source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
      shuffleOptions: true
    }
  ]
);
```

### Imágenes y PDF

El campo `media` es opcional:

```js
media: {
  type: "image", // "image" o "pdf"
  src: "assets/preguntas/pulsera.png",
  alt: "Pulsera con cuentas rojas y azules alternadas"
}
```

Reglas:

- La ruta es **relativa a la carpeta `simulador/`**. Ejemplos: `assets/preguntas/mi-imagen.png`, `../1-superpeque/Misión 1: Huellas.pdf`.
- Si usas una ruta nueva, crea también la carpeta correspondiente dentro de `simulador/`; por ejemplo, `simulador/assets/preguntas/`.
- También se acepta una URL `http(s)`, pero el simulador está pensado para funcionar sin conexión; es preferible alojar el recurso en el repositorio.
- No se permiten rutas `javascript:`, `vbscript:` ni URI `data:`.
- En imágenes, escribe siempre el texto alternativo: lo exige el editor y ayuda a la accesibilidad.
- Para archivos nuevos, evita espacios, acentos y mayúsculas mezcladas en el nombre. GitHub Pages distingue mayúsculas y minúsculas.
- Los recursos no se precargan: para verlos sin conexión, deben haberse abierto antes para que el service worker los guarde.

---

## 4. Reglas que valida el sistema

El validador y el editor comprueban:

- `id` no vacío y único entre todas las preguntas personalizadas. El validador detecta ids repetidos dentro de un archivo y entre archivos distintos.
- `categories`: al menos una, y debe existir en `data/categories.js`. No se permiten ids inventados. El conjunto de categorías debe coincidir con el nombre del archivo.
- `title`, `prompt` y `explanation`: no vacíos.
- `difficulty`: exactamente `1`, `2` o `3`.
- `type`: `single` o `multiple`.
- `options`: entre 2 y 6, todas con texto y sin textos repetidos (sin distinguir mayúsculas).
- `single`: exactamente una opción con `correct: true`.
- `multiple`: al menos dos opciones con `correct: true`.
- `shuffleOptions`: si se indica, debe ser `true` o `false`.
- `media`: tipo `image` o `pdf`, ruta no vacía y sin esquemas peligrosos.

El validador también comprueba la estructura de la carpeta `data/questions-custom/`: que exista, que cada archivo `.js` asigne un arreglo a `window.BEBRAS_QUESTIONS`, que su nombre use categorías válidas sin repeticiones y en orden canónico, y que todas las preguntas del archivo tengan exactamente ese conjunto de categorías.

Además, un id personalizado que coincida con uno del banco base **reemplaza** esa pregunta al cargar la aplicación. El validador lo permite, pero muestra una advertencia. Evítalo salvo que quieras corregir una pregunta existente; en ese caso, usa el mismo id a propósito.

---

## 5. Errores frecuentes y cómo resolverlos

| Mensaje del validador | Causa | Solución |
|-----------------------|-------|----------|
| «Una pregunta de una respuesta debe tener exactamente una opción correcta.» | En `single` hay cero o dos o más correctas. | Deja una sola con `correct: true` o cambia `type` a `multiple`. |
| «Una pregunta de varias respuestas debe tener al menos dos opciones correctas.» | En `multiple` hay menos de dos correctas. | Marca al menos dos, o cambia a `single`. |
| «La opción "X" está repetida.» | Dos opciones tienen el mismo texto. | Redacta opciones distintas. |
| «La categoría "X" no existe.» | Error de escritura en el id de categoría. | Usa uno de los seis ids de la tabla inicial. |
| «El id "X" está repetido.» | Dos preguntas personalizadas comparten id (en el mismo archivo o en archivos distintos). | Cambia el id de una de ellas. |
| «La ruta del medio no puede usar javascript:, vbscript: ni data:.» | `media.src` usa un esquema no permitido. | Usa una ruta relativa o una URL `http(s)`. |
| «data/questions-custom/…: debe asignar un arreglo a window.BEBRAS_QUESTIONS.» | Se rompió la estructura de un archivo personalizado. | Mantén el `push(...)` que genera el editor. |
| «data/questions-custom/…: el nombre del archivo contiene la categoría desconocida…» o «…deben estar en orden canónico…» | El nombre del archivo no sigue la regla de categorías. | Renombra el archivo con los ids en orden canónico o usa `all.js` para las seis categorías. |
| «data/questions-custom/…, «id»: las categorías de la pregunta no coinciden con las del archivo (…).» | Una pregunta está en un archivo cuya combinación no coincide con sus categorías. | Mueve la pregunta al archivo correcto o corrige sus `categories`. |
| «data/questions-custom: no se pudo leer el directorio (…).» | Falta la carpeta o no se puede leer. | Crea `simulador/data/questions-custom/` con sus archivos `.js`. |
| Advertencia: «reemplaza a una pregunta del banco base» | El id personalizado coincide con uno base. | Cambia el id si no quieres reemplazarla. |

El validador también exige que el **banco base** siga teniendo 36 preguntas, 6 por categoría, con 2 fáciles, 2 medias y 2 difíciles. Si agregas preguntas a `data/questions.js`, fallará: van en algún archivo de `data/questions-custom/`.

---

## 6. Probar los archivos publicados

Después de actualizar los archivos de `data/questions-custom/`, conviene probar la aplicación servida por HTTP, no solo con el editor:

```bash
cd /ruta/al/repositorio
python3 -m http.server 8000
```

Abre `http://localhost:8000/simulador/` y comprueba:

1. La portada carga sin errores y muestra las seis categorías.
2. El total de preguntas de la categoría incluye las nuevas.
3. Una simulación con preguntas nuevas se corrige bien.
4. La revisión muestra la explicación y, si aplica, la imagen o el PDF.
5. En preguntas de varias respuestas, marcar solo una correcta no cuenta como acierto.

Si algo falla, abre la consola del navegador: las preguntas inválidas se descartan al cargar y dejan un mensaje `[Bebras] Pregunta inválida…` con el id y el motivo.

---

## 7. Actualizar o eliminar preguntas publicadas

- **Actualizar:** edita la pregunta en el editor (o importa el `.json` con el mismo id), guarda y vuelve a exportar. Copia el archivo generado en `simulador/data/questions-custom/`, valida y haz commit. Si cambias las categorías de una pregunta editada a mano, muévela al archivo que corresponda a su nueva combinación.
- **Eliminar una pregunta local sin publicar:** usa el botón **Eliminar** de la lista del editor. Esta acción solo borra la copia guardada en ese navegador.
- **Eliminar una pregunta publicada:** quita el objeto del archivo correspondiente en `data/questions-custom/`, valida y publica.
- **Corregir una pregunta del banco base:** crea una pregunta personalizada con el **mismo id** de la base (editando el `.js` a mano o importando un `.json` con ese id). Al cargar, la personalizada reemplaza a la original. El validador avisará de la sustitución.
- **Volver a editar en el editor:** importa la copia `.json`. Si ya no la tienes, tendrás que editar el `.js` a mano o volver a crear la pregunta.

---

## 8. Lista de comprobación antes de publicar

- [ ] La pregunta tiene una sola respuesta correcta defendible (o varias, si es `multiple`).
- [ ] El enunciado se entiende sin conocimientos externos no explicados.
- [ ] Las opciones incorrectas son plausibles, pero claramente falsas.
- [ ] La explicación enseña algo y coincide con la respuesta marcada.
- [ ] La dificultad corresponde al grado de la categoría.
- [ ] Si hay diagrama de texto, se ve bien en pantalla estrecha y sin desplazamiento raro.
- [ ] Si hay imagen o PDF, la ruta funciona desde `simulador/` y el texto alternativo describe el recurso.
- [ ] El archivo está en `simulador/data/questions-custom/` y su nombre coincide con las categorías de sus preguntas.
- [ ] Si creaste una combinación nueva, agregaste su etiqueta `<script>` en `index.html` y `editor.html`, y su ruta en `CORE_ASSETS` de `sw.js`.
- [ ] Exportaste una copia `.json` como respaldo.
- [ ] `node simulador/tools/validate-questions.js` termina con «Validación correcta.»
- [ ] Probaste una simulación completa en el navegador.

---

## 9. Recordatorios importantes

- Las preguntas y respuestas son visibles en el JavaScript del cliente. El simulador es una herramienta de **entrenamiento**, no una evaluación oficial: no publiques preguntas que deban mantenerse secretas.
- Las preguntas locales no se sincronizan entre dispositivos hasta que se exportan y publican.
- El service worker solo se registra al servir la aplicación por HTTP(S). Abrir `index.html` con `file://` funciona, pero sin caché offline.
- En `file://`, algunos navegadores bloquean la vista incrustada de PDF; el enlace **Abrir PDF** sigue disponible.

Con esto puedes ampliar el banco sin tocar el núcleo del simulador ni romper las validaciones existentes. Recuerda que cada archivo de `data/questions-custom/` debe contener solo preguntas de la combinación indicada por su nombre y que, si creas una combinación nueva, debes registrar el archivo en `index.html`, `editor.html` y `sw.js`. Si vas a agregar muchas preguntas, mantén un archivo `.json` de respaldo y publica en tandas pequeñas: es más fácil detectar un error de contenido o de formato.
