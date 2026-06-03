# Reglas del Proyecto (AGENTS)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in node_modules/next/dist/docs/ before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

1. **Tracking de Errores:** Cuando cometas un error, regístralo en el archivo error.md. Explica el error y cómo lo solucionaste para evitar cometerlo de nuevo.
2. **Uso de Skills:** Siempre usa tus skills y herramientas disponibles antes de improvisar soluciones.
3. **Planificación:** Nunca escribas código sin tener una base sólida de lo que tienes que hacer (usa el Planning Mode).
4. **Registro de Aprendizaje:** Guarda en Apuntes.md cualquier cosa que aprendas y sea útil/replicable para el proyecto.
5. **Estética Core (Regla de Tonos Puros):** NUNCA usar blancos puros (`#ffffff`, `oklch(1 0 0)`) ni negros puros (`#000000`, `oklch(0 0 0)`). Todos los neutros deben estar ligeramente teñidos (tint) con el tono principal de la marca (en este caso verde, ej: `#fbfdfa` u `oklch(0.99 0.005 145)`). Usar las variables globales `--color-brand-white` y `--color-brand-black` para garantizar consistencia.
6. **Anti-AI Slop (Glassmorfismo):** Cuando se use glassmorfismo, aplicar el skill `/design-taste-frontend` y `/impeccable`. No depender solo de `backdrop-blur`. Añadir siempre un borde interior translucido (`border-white/10`) y una sombra interna sutil (`shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]`) para refracción física del cristal.
