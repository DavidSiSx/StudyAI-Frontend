# Registro de Errores

Este documento recopila errores encontrados y su solución para evitar cometerlos nuevamente.

## Errores de UI / Estilos

- **Consistencia de Tipografía:** Al crear nuevas secciones (como el Hero), se utilizó temporalmente una tipografía distinta a la definida para los títulos globales de la landing. **Solución**: Siempre revisar `globals.css` y reutilizar las clases de tipografía semántica (`text-display-lg`, `text-title-md`, etc.) para mantener la consistencia visual.
- **Tonos puros:** Se utilizaron blancos y negros puros (ej. `#ffffff`). **Solución**: La regla del proyecto estipula que todos los neutros deben estar teñidos con el color de marca. Usar siempre las variables CSS globales como `var(--color-brand-white)`.

## Errores de Rendimiento / LCP

- **LCP Image Priority:** Al auditar la web, Next.js arrojó el warning: _Image with src "/images/hero-chat-preview.webp" was detected as the Largest Contentful Paint (LCP). Please add the `loading="eager"` property if this image is above the fold._
  **Solución**: Siempre añadir la propiedad `priority` o `priority={true}` al componente `<Image />` de Next.js si la imagen va a estar renderizada en el Viewport inicial (Above the fold), para forzar el `loading="eager"`.
