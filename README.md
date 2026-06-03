# StudyAI Frontend

[![CI Pipeline](https://github.com/DavidSiSx/StudyAI-Frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/DavidSiSx/StudyAI-Frontend/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-729B1B?logo=vitest&logoColor=white)

Proyecto frontend para StudyAI, una plataforma que empodera a estudiantes con herramientas de estudio impulsadas por inteligencia artificial (generación de quizzes y resúmenes de documentos).

## Estado Actual

Hasta el momento se ha completado:

1. **Configuración inicial**: Inicialización del proyecto con Next.js, Tailwind CSS y Framer Motion.
2. **Sistema de Diseño Base**:
   - Definición de paleta de colores semántica usando variables `oklch`.
   - Regla estricta de no usar colores puros (blanco/negro), todo tintado con el color de marca.
   - Creación de primitivas de animación abstractas y delegadas (`AnimatedIcon`).
3. **Landing Page**:
   - Maquetación y estilización FSD de las secciones principales (Hero, Features, Dashboard Preview, CTA, Footer).
   - Animaciones Scroll-linked y Entrance.
   - Optimización de LCP y uso de imágenes en formato WebP local.
4. **Arquitectura FSD (Feature-Sliced Design)**:
   - Directorios organizados en `app`, `features`, `shared` y `widgets`.

## Stack Tecnológico

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS, CSS Grid/Flexbox
- **Animaciones**: Framer Motion, GSAP
- **Iconografía**: Lucide React
