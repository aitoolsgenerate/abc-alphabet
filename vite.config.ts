import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Relative base ensures assets, manifest, and service worker resolve
    // correctly on ANY GitHub Pages repository URL (/<repo>/) and root domains.
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Populates dist/service-worker.js with the exact hashed build output
      // so every HTML, CSS, JS, image, and icon file is precached for offline play.
      {
        name: 'inject-sw-precache',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const swPath = path.resolve(distDir, 'service-worker.js');
          if (!fs.existsSync(swPath)) {
            return;
          }

          const collected: string[] = ['./'];
          const allowedExt = new Set([
            '.html',
            '.js',
            '.css',
            '.png',
            '.jpg',
            '.jpeg',
            '.webp',
            '.svg',
            '.ico',
            '.woff',
            '.woff2',
            '.webmanifest',
          ]);

          const walk = (dir: string) => {
            for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
              const full = path.join(dir, entry.name);
              const rel = path.relative(distDir, full).replace(/\\/g, '/');
              if (entry.isDirectory()) {
                // Skip unbundled duplicate copy of src/assets to keep offline cache fast & small
                if (rel === 'src' || rel.startsWith('src/')) continue;
                walk(full);
              } else {
                if (rel === 'service-worker.js') continue;
                if (allowedExt.has(path.extname(entry.name).toLowerCase())) {
                  collected.push(`./${rel}`);
                }
              }
            }
          };

          walk(distDir);
          const uniqueAssets = Array.from(new Set(collected)).sort();
          const versionStamp = Date.now().toString(36);
          let swSource = fs.readFileSync(swPath, 'utf-8');
          swSource = swSource.replace(
            '__CACHE_VERSION__',
            versionStamp
          );
          swSource = swSource.replace(
            /const INJECTED_ASSETS = \/\* __PRECACHE_MANIFEST__ \*\/ \[[\s\S]*?\];/,
            `const INJECTED_ASSETS = ${JSON.stringify(uniqueAssets, null, 2)};`
          );
          fs.writeFileSync(swPath, swSource, 'utf-8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
