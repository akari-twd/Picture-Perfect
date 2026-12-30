import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const base = process.env.VITE_BASE_PATH || '/';
  const buildTime = new Date().toISOString();
  const appVersion =
    (process.env.VITE_APP_VERSION || '').trim() ||
    `1.0.${Math.floor(Date.now() / 60000) % 100000}`;
  const otaManifestUrl = (process.env.VITE_OTA_MANIFEST_URL || '').trim();
  const githubRepo = (process.env.VITE_GITHUB_REPO || '').trim();

  return {
    base,
    define: {
      __APP_VERSION__: JSON.stringify(appVersion),
      __BUILD_TIME__: JSON.stringify(buildTime),
      __OTA_MANIFEST_URL__: JSON.stringify(otaManifestUrl),
      __GITHUB_REPO__: JSON.stringify(githubRepo),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Serves /version.json in dev and emits dist/version.json on build for OTA checks
      {
        name: 'ota-version-manifest',
        configureServer(server) {
          server.middlewares.use('/version.json', (_req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', 'no-store');
            res.end(
              JSON.stringify({
                version: appVersion,
                buildTime,
                notes: 'Development build',
              })
            );
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          const manifest = {
            version: appVersion,
            buildTime,
            notes: `Picture Perfect v${appVersion}`,
            ...(githubRepo
              ? {
                  bundleUrl: `https://github.com/${githubRepo}/releases/latest/download/ota-bundle.zip`,
                }
              : {}),
          };
          fs.writeFileSync(
            path.join(distDir, 'version.json'),
            JSON.stringify(manifest, null, 2)
          );
        },
      },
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
