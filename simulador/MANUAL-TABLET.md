# Manual: usar el simulador Bebras en una tablet sin internet

**Aplica a:** `simulador/index.html` del repositorio Bebras Cuba
**Objetivo:** abrir el simulador en una tablet de forma local (sin internet) y resolver el aviso «Necesitas activar JavaScript».

---

## 1. El problema

Al copiar la carpeta `simulador` a una tablet y abrir `index.html`, aparece este mensaje:

> **Necesitas activar JavaScript**
>
> Este simulador funciona en tu navegador. Activa JavaScript para poder usarlo.

Ese texto forma parte de la propia página (bloque `<noscript>`) y solo se muestra cuando la aplicación que abre el archivo **no ejecuta JavaScript** o lo tiene desactivado.

El simulador **no necesita instalación, servidor ni internet**: está hecho con HTML, CSS y JavaScript clásicos y está preparado para funcionar abriendo `index.html` directamente desde el almacenamiento de la tablet (dirección `file://`). El registro del service worker y del manifest se omiten a propósito en `file://` y eso no impide su uso.

**Conclusión:** no hay que cambiar el simulador. El problema está en la aplicación con la que se abrió el archivo (un visor o una vista previa) o en la configuración de JavaScript del navegador.

### Causas más frecuentes

| Causa | Cómo se reconoce |
|-------|------------------|
| El administrador de archivos abrió el HTML en su visor interno | No hay barra de direcciones; la página se ve dentro de una app de archivos. |
| Se abrió desde WhatsApp, Telegram o Google Drive | El archivo se abrió desde el chat o la nube, no desde el almacenamiento local. |
| Se abrió dentro de un ZIP sin descomprimir | La ruta contiene `.zip` o se usó un visor de archivos comprimidos. |
| JavaScript desactivado en el navegador | Sí hay barra de direcciones, pero el navegador tiene JavaScript bloqueado. |

---

## 2. Solución recomendada en Android: abrir con un navegador real

### Paso 1. Copiar la carpeta completa

1. Copia la carpeta `simulador` completa a la memoria interna de la tablet, por ejemplo en `Descargas` (`Download`).
2. Si recibiste el simulador como archivo ZIP, **descomprímelo primero**. No abras `index.html` desde dentro del ZIP: el visor de comprimidos no ejecuta JavaScript.
3. Verifica que dentro de `simulador` estén, como mínimo:

```
simulador/
├── index.html
├── css/
├── js/
├── data/
└── assets/
```

Si falta alguna de esas carpetas, la aplicación no cargará bien.

### Paso 2. Abrir el archivo con Chrome, Firefox, Edge o Samsung Internet

Tienes dos formas:

**Opción A: desde el administrador de archivos**

1. Abre la app de archivos de la tablet y entra en `Descargas/simulador`.
2. Mantén pulsado `index.html`.
3. Elige **Abrir con** y selecciona **Chrome** (o Firefox, Edge, Samsung Internet).
4. Si la tablet pregunta si quieres usar esa app siempre para archivos HTML, puedes confirmarlo.

**Opción B: escribiendo la ruta en el navegador**

1. Abre Chrome (o el navegador que prefieras).
2. Escribe la ruta completa en la barra de direcciones. Ejemplos:

```
file:///sdcard/Download/simulador/index.html
file:///storage/emulated/0/Download/simulador/index.html
```

Si la carpeta está en una tarjeta SD, la ruta cambia. Busca la ruta real en la app de archivos; suele tener la forma:

```
file:///storage/XXXX-XXXX/simulador/index.html
```

### Paso 3. Activar JavaScript si el aviso continúa en el navegador

Si ya estás en un navegador con barra de direcciones y aun así aparece el mensaje, activa JavaScript en sus ajustes:

- **Chrome:** menú de tres puntos → **Configuración** → **Configuración de sitios** → **JavaScript** → **Permitir**.
- **Firefox:** menú de tres puntos → **Configuración** → **Avanzado** → **Activar JavaScript**.
- **Samsung Internet:** menú → **Configuración** → **Usabilidad** → **JavaScript** (actívalo).
- **Edge:** menú → **Configuración** → **Privacidad y seguridad** → **JavaScript** → **Permitido**.
- **Opera:** **Configuración** → **Avanzado** → **JavaScript**.

Los nombres exactos pueden variar según la versión del navegador. Si no encuentras la opción, usa la búsqueda dentro de Configuración y escribe «JavaScript».

### Paso 4. Verificar que funciona

Debe aparecer la portada con el título **«¡Desafía tu mente!»**, las seis categorías (SuperPeques, Peques, Benjamín, Cadetes, Junior y Senior) y el botón para comenzar la simulación. La barra de direcciones debe empezar por `file:///`.

---

## 3. Solución en iPad (iPadOS)

La app **Archivos** muestra una vista previa que no ejecuta JavaScript, y Safari no permite navegar libremente por rutas `file://` del almacenamiento. Opciones prácticas:

1. **App de archivos con navegador integrado:** instala *Documents* de Readdle (gratuita), copia la carpeta `simulador` a su almacenamiento y abre `index.html` con su navegador interno.
2. **Servidor local en la tablet:** usa una app de servidor HTTP local, inicia el servidor en la carpeta `simulador` y abre en Safari la dirección que indique la app (por ejemplo, `http://127.0.0.1:8080`).
3. **Versión publicada en GitHub Pages:** abre el simulador una vez con internet en Safari y usa **Compartir → Añadir a pantalla de inicio**. El service worker lo deja disponible sin conexión después de esa primera carga (ver sección 5).

Comprobación de JavaScript en Safari: **Ajustes → Apps → Safari → Avanzado → JavaScript** (en versiones anteriores: **Ajustes → Safari → Avanzado → JavaScript**). Está activado por defecto; si alguien lo desactivó, actívalo.

---

## 4. Alternativa: servir el simulador por HTTP local

Si el navegador de la tablet sigue sin abrir `file://` correctamente, sirve la carpeta por HTTP. Esta vía también activa el service worker y permite instalar la app en la pantalla de inicio. En Android, la forma más estable es usar una app de servidor HTTP de Play Store (sección 4.2).

### 4.1 En la propia tablet con Termux (Android)

1. Instala **Termux** (F-Droid o Play Store).
2. Ejecuta:

```bash
pkg update
pkg install python
termux-setup-storage
cd ~/storage/downloads/simulador
python -m http.server 8000
```

3. Abre Chrome en la tablet y visita:

```
http://127.0.0.1:8000
```

### 4.2 Con una app de servidor HTTP (forma más estable en Android)

Esta es la forma más estable, porque simula cómo funciona una web real y evita todas las restricciones del protocolo `file://`.

1. Instala una aplicación de servidor HTTP local desde Play Store, como **Simple HTTP Server** o **KSWEB**.
2. Abre la app y selecciona la carpeta donde tienes el archivo del simulador. Por ejemplo:

   ```
   /storage/0183-0290/simulador/
   ```

   La ruta puede variar según la tablet y la tarjeta SD; busca la carpeta real desde la app de archivos o desde el selector de carpetas de la app de servidor.
3. Inicia el servidor. La aplicación te mostrará una dirección local, generalmente algo como:

   ```
   http://127.0.0.1:8080
   ```

4. En Chrome, escribe esa dirección seguida del archivo `index.html`, por ejemplo:

   ```
   http://127.0.0.1:8080/index.html
   ```

   y podrás ver la página sin problemas.

Con este método el simulador se comporta como una página web normal: JavaScript funciona sin restricciones, el service worker puede registrarse y el navegador permite añadir la aplicación a la pantalla de inicio.

### 4.3 Desde una computadora en la misma red Wi-Fi

En la computadora, desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Averigua la IP de la computadora (`ip a` en Linux, `ipconfig` en Windows) y en la tablet abre:

```
http://IP_DE_LA_COMPUTADORA:8000/simulador/
```

Ambos equipos deben estar en la misma red y el firewall de la computadora debe permitir el puerto 8000. Esta variante es útil para un aula: una sola computadora sirve el simulador a varias tablets.

---

## 5. Alternativa: publicar en GitHub Pages y usar sin conexión

El simulador ya está preparado para publicarse (ver `README.md`, sección «Publicar en GitHub Pages»):

1. Publica el repositorio y activa Pages en **Settings → Pages**.
2. En la tablet, abre una vez con internet:

   ```
   https://<usuario>.github.io/<repositorio>/simulador/
   ```
3. Espera a que termine de cargar. El service worker guarda en caché los archivos de la aplicación.
4. En Chrome, usa el menú → **Añadir a pantalla de inicio** para abrirlo como una app.
5. A partir de ahí funciona sin conexión. Las imágenes y PDF de las preguntas se guardan en caché cuando se abren por primera vez.

Ten en cuenta que la primera visita y las actualizaciones necesitan internet. Para entrenamiento totalmente local, las vías de las secciones 2 y 4 son más directas.

---

## 6. Lista de verificación

- [ ] La carpeta `simulador` se copió completa (con `css`, `js`, `data` y `assets`).
- [ ] El archivo se abrió con un navegador real, no con un visor o vista previa.
- [ ] JavaScript está activado en ese navegador.
- [ ] La barra de direcciones muestra `file:///.../simulador/index.html` o `http://...`.
- [ ] Se ve la portada con las seis categorías.
- [ ] Una simulación de 1 pregunta llega hasta los resultados y la revisión.
- [ ] Las imágenes o PDF de una pregunta se muestran o abren con su enlace.
- [ ] Al cerrar y reabrir la pestaña, la simulación guardada sigue disponible.

---

## 7. Solución de problemas

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| «Necesitas activar JavaScript» sin barra de direcciones | Visor interno o vista previa sin JavaScript | Abrir `index.html` con Chrome o Firefox (sección 2). |
| El mismo aviso en un navegador con barra de direcciones | JavaScript desactivado en el navegador | Activarlo en los ajustes del navegador (sección 2, paso 3). |
| Página en blanco o sin estilos | Carpeta incompleta o se abrió otro HTML | Copiar la carpeta completa y abrir `simulador/index.html`. |
| Las categorías dicen «Sin preguntas disponibles» | No cargó `data/questions.js` o la carpeta `data/questions-custom/` | Verificar que la carpeta `data` esté completa y en su sitio, con todos los archivos de `data/questions-custom/`. |
| «No se pudo cargar la imagen de esta pregunta» | Falta la imagen o se movió de `assets/preguntas/questions/` | Restaurar la carpeta `assets` completa. |
| El PDF de una pregunta no se muestra incrustado | Algunos navegadores bloquean PDF incrustado en `file://` | Usar el enlace **Abrir PDF** que aparece bajo el marco. |
| Las respuestas no se conservan al cerrar | Modo incógnito o almacenamiento local bloqueado | Usar el modo normal del navegador o servir por HTTP local (sección 4). |
| Se abre el código HTML como texto | Se eligió un editor de texto como aplicación | Volver a abrir con **Abrir con → Chrome/Firefox**. |
| La tablet no ofrece Chrome al abrir el archivo | El administrador de archivos no muestra la opción | Escribir la ruta `file:///...` directamente en Chrome. |
| En iPad no se puede abrir desde Archivos | La vista previa de iPadOS no ejecuta JavaScript | Usar Documents, un servidor local o GitHub Pages (sección 3). |

---

## 8. Qué NO hace falta hacer

- **No** hay que modificar el código del simulador para tablets: el diseño ya es adaptable y los botones tienen un tamaño táctil adecuado.
- **No** hay que instalar el simulador como APK ni activar opciones de desarrollador.
- **No** hay que conectarse a internet para usar la vía `file://` o el servidor local.
- **No** es un error que el service worker no se registre en `file://`: está diseñado así y la aplicación funciona igual.
- La única configuración que puede ser necesaria es **activar JavaScript en el navegador**, que es un ajuste de la app del navegador, no del sistema operativo.

---

## 9. Resumen

1. El simulador está correcto y no requiere cambios: el aviso proviene de que el visor usado para abrir `index.html` no ejecuta JavaScript.
2. La solución recomendada es abrir el archivo con un navegador real y verificar que JavaScript esté activado. En iPad, usar una app con navegador integrado, un servidor local o la versión publicada.
3. Si `file://` sigue dando problemas, servir la carpeta por HTTP local resuelve el caso y además habilita el uso como app instalada. La forma más estable en Android es instalar una app de servidor HTTP desde Play Store (por ejemplo, **Simple HTTP Server** o **KSWEB**), seleccionar la carpeta del simulador, iniciar el servidor y abrir en Chrome la dirección local, normalmente `http://127.0.0.1:8080/index.html` (sección 4.2).
