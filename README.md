# InforManiacs — Portal independiente

Recreación independiente del portal de conexiones de InforManiacs, basada en la estructura y estética original: React + TypeScript + Vite. **No es un volcado idéntico del repositorio de Lovable**, sino una implementación nueva con los archivos originales de marca que estaban disponibles.

## Ejecutar (Node.js 20.19+ o 22.12+)

```bash
npm install
npm run dev
```

Abrí la dirección local que muestre Vite (normalmente http://localhost:5173).

## Compilar

```bash
npm run build
npm run preview
```

El contenido listo para desplegar como web estática queda en `dist/`. Se puede alojar en GitHub Pages (con configuración de base), Netlify, Cloudflare Pages o cualquier hosting estático.

## Personalización

Los enlaces se encuentran en `src/main.tsx`. El Instagram nuevo ya está configurado como @informaniacstech. Los iconos sociales y las fichas son interactivos. TikTok/WhatsApp permanecen deshabilitados hasta tener enlaces oficiales.

Los recursos de marca están en `public/brand`. El logotipo se extrae, mediante recorte del viewBox, de la lámina SVG oficial; el kaomoji original se conserva separado. Puede ajustarse el recorte si el logo no se ve perfecto en determinado navegador.

## Notas

- Los datos originales de marca son propios de InforManiacs.
- Las fuentes Space Grotesk, Quicksand y Press Start 2P se cargan desde Google Fonts; para un sitio completamente autónomo, se deben alojar localmente según sus licencias.
- Se debe revisar visualmente el sitio en móvil y escritorio y ejecutar `npm run build` antes de publicar. Esta entrega no ha sido compilada en el entorno de la usuaria.
