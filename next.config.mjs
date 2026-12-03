import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

// BASE_PATH solo se define en el deploy de GitHub Pages (/TSL-transportes). En cPanel el sitio vive en la raíz.
const basePath = process.env.BASE_PATH || "";

/**
 * Export estático: `next build` genera /out para subirlo al cPanel de hosting-mexico.net.
 * El build de Next 15 siempre escribe sus archivos intermedios en `.next`, así que el servidor
 * local usa su propia carpeta (`.next-dev`). Así correr un build con `next dev` prendido no
 * corrompe la caché del servidor.
 */
// Versión one-page temporal: solo usa los archivos *.op.tsx de src/app y exporta a out-onepage/.
// El sitio completo no se toca (sus page.tsx se ignoran en este modo y los .op.tsx se ignoran en el normal).
const onePage = process.env.ONE_PAGE === "1";

export default function config(phase) {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    output: "export",
    ...(onePage
      ? { pageExtensions: ["op.tsx", "op.ts"], distDir: dev ? ".next-dev-op" : "out-onepage" }
      : dev && { distDir: ".next-dev" }),
    basePath,
    env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_ONE_PAGE: onePage ? "1" : "" },
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: true,
  };
}
