# Simulador de entrenamiento Bebras Cuba

Aplicación web estática para que estudiantes de 1.º a 12.º grado practiquen con cuestionarios aleatorios por categoría, cronómetro, puntuación y revisión de respuestas. Funciona sin conexión y no necesita instalación, servidor propio ni dependencias externas.

## Ruta rápida

1. Abre `simulador/index.html` en un navegador moderno.
2. Elige una categoría, la cantidad de preguntas y la duración.
3. Responde el cuestionario y pulsa **Finalizar desafío** para ver tu puntuación y la revisión.

Para trabajar con las preguntas, abre `simulador/editor.html` desde el mismo navegador.

## Qué incluye

| Pieza | Para qué sirve |
|-------|----------------|
| `index.html` | Aplicación del estudiante: inicio, quiz, resultados y revisión. |
| `editor.html` | Editor local para crear, importar y exportar preguntas. |
| `data/questions.js` | Banco base de 36 preguntas originales. |
| `data/questions-custom.js` | Preguntas importadas publicadas (48) y archivo que el editor puede generar. |
| `js/engine.js` | Motor puro: validación, mezcla, sesiones y puntuación. |
| `sw.js` | Service worker para usar la aplicación sin conexión por HTTP(S). |
| `tools/validate-questions.js` | Validador del banco y del archivo personalizado. |

## Cómo lo usa el estudiante

1. Elige una de las seis categorías: SuperPeques, Peques, Benjamín, Cadetes, Junior o Senior.
2. Selecciona cuántas preguntas quieres (hasta 20 como máximo, o el total disponible si es menor) y una duración de 15, 30, 40, 45 o 60 minutos.
3. Responde. Cada cambio se guarda automáticamente en este navegador.
4. Usa el navegador de preguntas para moverte, marcar dudas o volver a una pregunta anterior.
5. Al finalizar, revisa la respuesta correcta y la explicación de cada pregunta.

Las preguntas y el orden de las opciones se mezclan al azar. En las preguntas de varias respuestas, la corrección solo cuenta como correcta si se eligen exactamente las opciones correctas. Las preguntas sin responder cuentan como incorrectas.

Si se cierra la pestaña, la simulación queda en pausa y aparece un aviso en la portada para continuar. El cronómetro sigue corriendo aunque la pestaña esté cerrada. Si el tiempo termina mientras la pestaña está abierta, la sesión se envía automáticamente; si vuelves después, el aviso de la portada te permite ver los resultados con el tiempo agotado.

## Banco de preguntas

El banco base tiene **36 preguntas**, con esta distribución:

| Categoría | Grados | Preguntas | Fáciles | Medias | Difíciles | Múltiple |
|-----------|--------|-----------|---------|--------|-----------|----------|
| SuperPeques | 1.º y 2.º | 6 | 2 | 2 | 2 | 1 |
| Peques | 3.º y 4.º | 6 | 2 | 2 | 2 | 1 |
| Benjamín | 5.º y 6.º | 6 | 2 | 2 | 2 | 1 |
| Cadetes | 7.º y 8.º | 6 | 2 | 2 | 2 | 1 |
| Junior | 9.º, 10.º y ETP | 6 | 2 | 2 | 2 | 1 |
| Senior | 11.º, 12.º y ETP | 6 | 2 | 2 | 2 | 1 |

Cada categoría incluye al menos una pregunta de varias respuestas con 5 o 6 opciones y 2 o más opciones correctas. Los identificadores del banco base van de `sp-01` a `sn-06`.

Además, el archivo publicado `data/questions-custom.js` contiene **48 preguntas importadas** de las misiones de las carpetas por categoría. Sus identificadores son `add-sp-01…`, `add-pq-01…`, `add-bn-01…`, `add-cd-01…` y `add-sn-01…`. Los PDF originales usados fueron renombrados con el prefijo `add_simu_` en su misma carpeta. Con el banco publicado, los totales por categoría son SuperPeques 16, Peques 16, Benjamín 16, Cadetes 14, Junior 6 y Senior 16. Las imágenes de apoyo están en `assets/preguntas/questions/`.

## Equipo y créditos

La página `desarrolladores.html` lista a los desarrolladores, las personas que hacen correcciones y los autores de ejercicios. Los datos se cargan desde `data/desarrolladores.js`, un archivo JavaScript que contiene el objeto JSON:

```js
window.BEBRAS_TEAM = {
  "title": "Equipo y créditos",
  "intro": "Texto de presentación",
  "groups": [
    {
      "id": "desarrollo",
      "title": "Desarrollo",
      "description": "Diseño, programación y mantenimiento de la aplicación.",
      "members": [
        {
          "fullName": "Nombre completo",
          "phone": "+53 5555 5555",
          "email": "persona@ejemplo.com",
          "avatar": "assets/avatares/avatar-1.svg",
          "role": "Desarrollo y mantenimiento"
        }
      ]
    }
  ]
};
```

- Se usa un archivo `.js` con el objeto JSON y no un `.json` porque los navegadores bloquean las peticiones `fetch` locales al abrir la página con `file://`. Así funciona igual abierta directamente o publicada en GitHub Pages.
- Edita el objeto como si fuera JSON, conservando `window.BEBRAS_TEAM =` al inicio y el `;` final.
- Cada grupo se muestra en una sección y cada integrante en una tarjeta con avatar circular, teléfono y correo.
- `avatar` puede ser una ruta relativa a `simulador/` o una URL `http(s)`. Se recomienda una imagen cuadrada; el CSS la recorta en círculo.
- Los integrantes de ejemplo llevan `"placeholder": true` y la página muestra un aviso. Quita esa propiedad (o ponla en `false`) cuando cargues los datos reales.

## Cómo agrega preguntas el docente

Guía detallada, con ejemplos y solución de errores: [`COMO-AGREGAR-PREGUNTAS.md`](COMO-AGREGAR-PREGUNTAS.md).

El editor guarda los cambios **solo en el navegador actual**. Para que todos los estudiantes los vean, hay que publicar el archivo generado.

> **Aviso:** `data/questions-custom.js` ya contiene las 48 preguntas importadas. El editor exporta solo las preguntas locales de ese navegador, así que reemplazar el archivo publicado sin más perdería las importadas. Haz antes una copia de respaldo o fusiona las preguntas en el archivo existente.

1. Abre `editor.html` y completa el formulario.
2. Guarda la pregunta y compruébala en la lista de preguntas locales.
3. Pulsa **Exportar para publicar (.js)**. Se descarga `questions-custom.js`.
4. Reemplaza `simulador/data/questions-custom.js` con ese archivo.
5. Valida y publica:

```bash
node simulador/tools/validate-questions.js
git add simulador/data/questions-custom.js
git commit -m "Add custom Bebras questions"
git push
```

También puedes usar **Exportar copia (.json)** como respaldo e **Importar** para recuperar preguntas en otro navegador.

### Publicar en GitHub Pages

1. Sube el repositorio a GitHub.
2. En **Settings → Pages**, elige la rama principal y la carpeta raíz del repositorio.
3. La aplicación quedará en `https://<usuario>.github.io/<repositorio>/simulador/`.
4. Comprueba que `index.html`, el editor y el service worker cargan sin errores.

No hace falta compilar nada: son archivos HTML, CSS y JavaScript clásicos.

## Formato de una pregunta

El editor genera objetos con esta forma. Todos los campos marcados como obligatorios se validan antes de guardar y antes de publicar.

```js
{
  id: "local-ejemplo",
  categories: ["peques"],          // una o más categorías válidas
  difficulty: 2,                   // 1 = fácil, 2 = media, 3 = difícil
  title: "Título breve",
  prompt: "Enunciado de la pregunta.",
  visual: "Diagrama opcional\nen texto monoespaciado",
  type: "single",                  // "single" o "multiple"
  options: [
    { text: "Opción A", correct: false },
    { text: "Opción B", correct: true }
  ],
  explanation: "Explicación que se muestra al revisar.",
  source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
  media: {
    type: "image",                 // "image" o "pdf"
    src: "assets/preguntas/imagen.png",
    alt: "Descripción de la imagen"
  },
  shuffleOptions: true
}
```

Reglas principales:

- Entre 2 y 6 opciones, sin textos repetidos.
- `single`: exactamente una opción correcta.
- `multiple`: al menos dos opciones correctas.
- `media.src` debe ser una ruta relativa a `simulador/` o una URL `http(s)`; no se permiten enlaces `javascript:`, `vbscript:` ni URI `data:`.
- Si una pregunta se asocia a varias categorías, aparece en el banco de todas ellas.

El editor asigna identificadores `local-...` a las preguntas nuevas para no chocar con el banco base. Los identificadores importados se conservan.

## Validar el banco

Desde la raíz del repositorio:

```bash
node simulador/tools/validate-questions.js
```

El comando comprueba categorías, 36 preguntas base, distribución 2/2/2, identificadores, fuentes, preguntas de varias respuestas y cobertura temática. También valida el archivo `data/questions-custom.js`. Sale con código `0` si todo está correcto y con código `1` si hay errores.

## Uso sin conexión y almacenamiento

- **Sin conexión:** en GitHub Pages, el service worker cachea los archivos propios después de la primera visita. La aplicación sigue funcionando sin red.
- **`file://`:** abre `index.html` directamente; también funciona, aunque el service worker solo se registra en `http:` y `https:`.
- **Servidor local opcional:**

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000/simulador/`.

Los datos se guardan únicamente en el navegador:

| Clave | Contenido |
|-------|-----------|
| `bebras.sim.session.v1` | Simulación actual o última simulación terminada. |
| `bebras.sim.customQuestions.v1` | Preguntas creadas en el editor local. |

No hay cuentas, servidor ni envío de respuestas. Si se borran los datos del sitio, se pierden la simulación y las preguntas locales. Las preguntas ya publicadas en el repositorio no se borran.

## Accesibilidad

- Navegación completa con teclado y foco visible.
- Objetivos táctiles de al menos 44 px.
- Estados con texto e iconos, no solo con color.
- Formularios con etiquetas, ayudas y mensajes de error asociados.
- Diseño adaptable desde 360 px, sin desplazamiento horizontal de la página.
- Respeta `prefers-reduced-motion`.

## Limitaciones

- Es una herramienta de entrenamiento, no una evaluación oficial de Bebras.
- Las preguntas locales no se sincronizan entre dispositivos hasta que se exportan y publican.
- En `file://`, algunos navegadores bloquean la vista incrustada de PDF; el enlace **Abrir PDF** sigue disponible.
- El service worker no se registra en `file://`, por lo que la caché offline solo aplica al servir la aplicación por HTTP(S).
- Las rutas de imágenes y PDF son relativas a la carpeta `simulador/`.
- Las imágenes y PDF de las preguntas no se precargan: para verlos sin conexión deben haberse abierto antes, de modo que el service worker los guarde en la caché.

## Siguiente paso

Abre `simulador/index.html`, prueba una simulación completa y, si vas a publicar preguntas nuevas, ejecuta el validador antes de hacer commit.
