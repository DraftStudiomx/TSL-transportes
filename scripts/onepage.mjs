// Corre Next en modo one-page temporal:  node scripts/onepage.mjs dev | build
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const cmd = process.argv[2] === "dev" ? "dev" : "build";
const env = { ...process.env, ONE_PAGE: "1" };
const r = spawnSync("npx", ["next", cmd, ...(cmd === "dev" ? ["-p", "3001"] : [])], { stdio: "inherit", env, shell: true });

if (cmd === "build" && r.status === 0) {
  // En modo one-page Next no genera robots/sitemap: se escriben aquí
  const site = "https://tslmexico.com";
  writeFileSync("out-onepage/robots.txt", `User-Agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  writeFileSync(
    "out-onepage/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      `<url><loc>${site}/</loc><changefreq>monthly</changefreq><priority>1</priority></url>\n` +
      `<url><loc>${site}/aviso-de-privacidad/</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>\n</urlset>\n`
  );
  // cPanel (Apache): página 404 propia, sin listado de carpetas, compresión y caché de estáticos
  const htaccess = [
    "ErrorDocument 404 /404.html",
    "Options -Indexes",
    "",
    "<IfModule mod_deflate.c>",
    "  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/plain",
    "</IfModule>",
    "",
    "<IfModule mod_expires.c>",
    "  ExpiresActive On",
    '  ExpiresByType text/html "access plus 0 seconds"',
    '  ExpiresByType image/webp "access plus 30 days"',
    '  ExpiresByType image/jpeg "access plus 30 days"',
    '  ExpiresByType image/svg+xml "access plus 30 days"',
    '  ExpiresByType font/woff2 "access plus 1 year"',
    '  ExpiresByType application/javascript "access plus 1 year"',
    '  ExpiresByType text/css "access plus 1 year"',
    "</IfModule>",
  ];
  writeFileSync("out-onepage/.htaccess", htaccess.join("\n") + "\n");
  console.log("\nOne-page lista en out-onepage/ (sube su contenido a public_html).");
}
process.exit(r.status ?? 1);
