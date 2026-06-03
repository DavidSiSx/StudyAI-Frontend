import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Configuración de Tailwind Merge para que reconozca nuestras clases personalizadas
 * de tipografía (del globals.css) como tamaños de fuente y no como colores.
 */
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-body-lg",
        "text-label-sm",
        "text-headline-md",
        "text-body-md",
        "text-title-lg",
        "text-headline-md-mobile",
        "text-label-md",
        "text-display-lg-mobile",
        "text-display-lg",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs))
}
