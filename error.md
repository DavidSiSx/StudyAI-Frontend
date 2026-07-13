# Registro de Errores

Este documento recopila errores encontrados y su solución para evitar cometerlos nuevamente.

## Errores de UI / Estilos

- **Consistencia de Tipografía:** Al crear nuevas secciones (como el Hero), se utilizó temporalmente una tipografía distinta a la definida para los títulos globales de la landing. **Solución**: Siempre revisar `globals.css` y reutilizar las clases de tipografía semántica (`text-display-lg`, `text-title-md`, etc.) para mantener la consistencia visual.
- **Tonos puros:** Se utilizaron blancos y negros puros (ej. `#ffffff`). **Solución**: La regla del proyecto estipula que todos los neutros deben estar teñidos con el color de marca. Usar siempre las variables CSS globales como `var(--color-brand-white)`.

## Errores de Rendimiento / LCP

- **LCP Image Priority:** Al auditar la web, Next.js arrojó el warning: _Image with src "/images/hero-chat-preview.webp" was detected as the Largest Contentful Paint (LCP). Please add the `loading="eager"` property if this image is above the fold._
  **Solución**: Siempre añadir la propiedad `priority` o `priority={true}` al componente `<Image />` de Next.js si la imagen va a estar renderizada en el Viewport inicial (Above the fold), para forzar el `loading="eager"`.

## Errores de TypeScript / Motion

- **Motion ease array type:** Al usar un array de cubic-bezier `[0.16, 1, 0.3, 1]` dentro de `Variants` de Framer Motion, TypeScript infiere `number[]` en vez del tuple `[number, number, number, number]`. Esto causa error de tipos. **Solución**: Siempre tipar el ease como tuple: `ease: [0.16, 1, 0.3, 1] as [number, number, number, number]`.
- **Warning: `asChild` on DOM elements (Shadcn/Base UI):** React lanza un error rojo de hidratación si se usa `asChild` en componentes nuevos de Shadcn (los cuales han empezado a migrar de Radix a `@base-ui`). Base UI **NO** soporta `asChild`, en su lugar usa el prop `render={<Element />}`. **Solución:** Reemplazar `<TooltipTrigger asChild><Link/></TooltipTrigger>` por `<TooltipTrigger render={<Link/>} />`.
- **ReferenceError: X is not defined (Imports olvidados):** Al refactorizar y agregar iconos rápidamente a un arreglo (ej. `NAV_ITEMS`), olvidé importarlos en la parte superior del archivo. Esto tumba la aplicación instantáneamente. **Solución:** Siempre auditar y actualizar los `import` después de modificar dependencias de UI o agregar nuevos componentes, antes de verificar en el navegador.

## Errores de Accesibilidad / Contraste

- **Botones secundarios ilegibles (Tailwind v4 vs Shadcn):** En Tailwind v4, si inyectas un color oscuro en `--color-secondary`, Shadcn intentará usar `--secondary-foreground` del `:root` predeterminado (que suele ser texto oscuro), resultando en fondo oscuro con texto oscuro. **Solución:** Sobrescribir las variables de mapeo de Shadcn en `globals.css` para que referencien directamente a los tokens generados por Material Theme (ej. `--color-secondary-foreground: var(--color-on-secondary);`). Así el texto siempre contrastará con el fondo (blanco sobre verde oscuro).

## Errores de Supabase Storage

- **"Bucket not found" al cargar PDF en iframe:** Se construían URLs públicas hardcodeadas (`/storage/v1/object/public/documents/...`) pero el bucket `documents` era **privado**. Las URLs públicas no funcionan con buckets privados. **Solución:** Usar `supabase.storage.from('documents').createSignedUrl(path, 86400)` desde las server actions de Next.js para generar URLs firmadas temporales (24h). El cliente de Supabase se instala en el frontend con las keys en `.env.local` (sin prefijo `NEXT_PUBLIC_` para que no se expongan al navegador). Zero cambios en el backend.
