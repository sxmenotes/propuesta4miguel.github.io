# Faldeos La Lajuela · Propuesta «Aire de Valle»

Landing page de una sola página (HTML5 + CSS3 + JavaScript vanilla, Vite como herramienta de desarrollo y compilación, animaciones con Anime.js).

Estética luminosa y hospitalaria pensada para escapadas en familia, pareja o grupo: cabecera flotante en cápsula, apertura panorámica, postales 2×2 de la fauna en libertad, tarjetas de servicios con iconos vectoriales finos y guía en tres pasos para concretar la reserva por WhatsApp. Tipografías: `Bricolage Grotesque` (títulos) + `DM Sans` (texto).

## Ejecutar

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera /dist
npm run preview  # previsualiza el build
```

## Cambiar el número de WhatsApp

Abre `src/main.js` y edita **una sola constante** al inicio del archivo:

```js
const WHATSAPP_NUMBER = "56900000000"; // [COMPLETAR]
```

Formato internacional, solo dígitos (ej. `56912345678`). Se usa tanto en el formulario de contacto como en el botón de WhatsApp del footer.

## Reemplazar imágenes

Los archivos en `assets/*.svg` son marcadores de posición con proporción definida. Sube tus fotos reales a `assets/` y actualiza el atributo `src` en `index.html` (manteniendo `width`/`height` acordes a la foto real y ajustando el `alt`). Para usar un video de fondo en el hero, reemplaza la etiqueta `<img src="assets/hero.svg" ...>` en `.hero-window` por un `<video autoplay muted loop playsinline>`.

## Reemplazar textos [COMPLETAR]

Busca `[COMPLETAR]` y `[TESTIMONIO DE EJEMPLO]` en `index.html`. Pendientes: dirección y referencias de llegada, capacidad y equipamiento por cabaña, condiciones de servicios adicionales, testimonios reales, historia y datos legales. Confirma también el nombre comercial del negocio, tomado de `@faldeos.lalajuela`.

## Quitar la sección «Historia» (opcional)

Elimina `<section class="section" id="historia">...</section>` y los enlaces `#historia` del menú superior y del footer.

## Paleta

`#FCFAF6` blanco cal · `#F1ECE1` arena tibia · `#FFFFFF` blanco puro · `#1E232B` carbón · `#1D3C6A` azul añil profundo (acento) · `#DFC99B` trigo suave

