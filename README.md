# Cabañas Boutique Faldeos La Lajuela

Landing page oficial de **Cabañas Boutique Faldeos La Lajuela** (*Santa Cruz · Valle de Colchagua · Chile*), construida con HTML5, CSS3, JavaScript modular y Vite.

## Características principales

- **Multi-idioma (`ES` / `EN` / `PT`)**: selector con banderas en la barra superior (`src/i18n.js`) que traduce interfaz, formularios, galería, experiencias y mensajes de reserva.
- **Reserva directa sin comisiones**: barra rápida en el hero y formulario completo (`#form-contacto`) con cálculo automático de noches, vista previa en vivo y envío directo por WhatsApp (`+56988077451`) o correo electrónico.
- **Galerías y experiencias interactivas**: carruseles automáticos cada 2 segundos pausados fuera de pantalla con `IntersectionObserver`, filtros por categoría y visor lightbox con navegación.
- **Reseñas verificadas**: tarjetas destacadas y modal con las 20 reseñas completas (`src/reviews-data.js`).
- **Optimizado para móvil, tablet (iPad) y escritorio**: encabezado flotante tipo Liquid Glass, carga diferida de imágenes (`decoding="async"`), `content-visibility: auto` y animaciones por compositor sin dependencias externas bloqueantes.

## Comandos

```bash
npm install
npm run dev      # servidor de desarrollo Vite
npm run build    # genera el build de producción en dist/
npm run preview  # previsualiza el build de producción
```

## Estructura principal

- `index.html` — Estructura semántica y secciones de la landing page.
- `src/styles.css` — Sistema de diseño, diseño responsivo y estilos de componentes.
- `src/main.js` — Navegación, formularios, carruseles, lightbox, modal de reseñas y animaciones.
- `src/i18n.js` — Diccionario de traducciones y selector de idioma (`es`, `en`, `pt`).
- `src/reviews-data.js` — Datos de las 20 reseñas de huéspedes.
- `assets/` — Logotipo oficial y fotografías optimizadas.
