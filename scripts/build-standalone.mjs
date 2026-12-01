import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distAssetsDir = path.join(rootDir, 'dist', 'assets');

// Find the compiled Tailwind CSS produced by `vite build`
const cssFile = fs
  .readdirSync(distAssetsDir)
  .find((file) => file.endsWith('.css'));

if (!cssFile) {
  throw new Error('Could not find compiled CSS in dist/assets. Run vite build first.');
}

const cssContent = fs.readFileSync(path.join(distAssetsDir, cssFile), 'utf8');

// Bundle the React app as a self-contained IIFE so it works directly via file://
const jsResult = await esbuild({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  target: ['es2020'],
  loader: {
    '.css': 'empty',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
    'import.meta.env': '{}',
  },
});

const jsContent = jsResult.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');

const standaloneHtml = `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hydrowell Plumbing — Plumbing Solutions, Perfect Flow</title>
    <meta
      name="description"
      content="Reliable plumbing fixes from small leaks to major installs, delivered with precision and honesty. 24/7 emergency plumbing service in Austin, TX."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>${cssContent}</style>
  </head>
  <body class="bg-page text-navy antialiased selection:bg-accent/20 selection:text-navy">
    <div id="root"></div>
    <script>${jsContent}</script>
  </body>
</html>
`;

const outPath = path.join(rootDir, 'hydrowell-website.html');
fs.writeFileSync(outPath, standaloneHtml, 'utf8');
console.log(`Standalone preview created at ${outPath} (${(standaloneHtml.length / 1024).toFixed(1)} KB)`);
