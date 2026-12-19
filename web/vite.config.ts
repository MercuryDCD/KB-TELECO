import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load as parseYaml } from "js-yaml";
import { defineConfig, type Plugin } from "vite";
import preact from "@preact/preset-vite";
import { VitePWA } from "vite-plugin-pwa";
import { buildKbData } from "./scripts/build-kb-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VAULT_ROOT = path.resolve(__dirname, "..");

interface SiteConfigSnapshot {
  id: string;
  title: string;
  brandName: string;
  metaDescription: string;
  storagePrefix: string;
  defaultLanguage: string;
}

function readSiteConfigSync(): SiteConfigSnapshot {
  const fallback: SiteConfigSnapshot = {
    id: "kb",
    title: "Knowledge Base",
    brandName: "Knowledge Base",
    metaDescription: "Interactive Knowledge Base",
    storagePrefix: "kb:",
    defaultLanguage: "en",
  };
  try {
    const raw = fs.readFileSync(path.join(VAULT_ROOT, "kb.config.yaml"), "utf-8");
    const parsed = (parseYaml(raw) as Record<string, Record<string, unknown>>) || {};
    const site = parsed.site || {};
    const id = String(site.id || fallback.id).trim() || fallback.id;
    return {
      id,
      title: String(site.title || fallback.title).trim(),
      brandName: String(site.brandName || site.title || fallback.brandName).trim(),
      metaDescription: String(site.metaDescription || site.lead || fallback.metaDescription).trim(),
      storagePrefix: String(site.storagePrefix || `${id}:`).trim(),
      defaultLanguage: String(site.defaultLanguage || fallback.defaultLanguage).trim(),
    };
  } catch {
    return fallback;
  }
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function kbHtmlPlugin(): Plugin {
  return {
    name: "kb-html-meta",
    transformIndexHtml(html) {
      const site = readSiteConfigSync();
      return html
        .replace(/%KB_LANG%/g, escapeHtmlAttr(site.defaultLanguage))
        .replace(/%KB_TITLE%/g, escapeHtmlAttr(site.title))
        .replace(/%KB_DESCRIPTION%/g, escapeHtmlAttr(site.metaDescription))
        .replace(/%KB_STORAGE_PREFIX%/g, JSON.stringify(site.storagePrefix));
    },
  };
}

function kbWatchPlugin(): Plugin {
  const watchedPaths = [
    path.join(VAULT_ROOT, "concepts"),
    path.join(VAULT_ROOT, "maps"),
    path.join(VAULT_ROOT, "assets"),
    path.join(VAULT_ROOT, "kb.config.yaml"),
  ];

  return {
    name: "kb-data",
    apply: "serve",
    async buildStart() {
      await buildKbData();
    },
    configureServer(server) {
      for (const p of watchedPaths) {
        server.watcher.add(p);
      }
      let pending: ReturnType<typeof setTimeout> | null = null;
      const triggerRebuild = (filePath: string) => {
        const normalized = path.resolve(filePath);
        if (!watchedPaths.some((p) => normalized === p || normalized.startsWith(p + path.sep))) {
          return;
        }
        if (pending) clearTimeout(pending);
        pending = setTimeout(async () => {
          try {
            await buildKbData();
            server.ws.send({ type: "full-reload" });
          } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            server.ws.send({
              type: "error",
              err: { message: error.message, stack: error.stack || "" },
            });
          }
        }, 120);
      };
      server.watcher.on("change", triggerRebuild);
      server.watcher.on("add", triggerRebuild);
      server.watcher.on("unlink", triggerRebuild);
    },
  };
}

const siteSnap = readSiteConfigSync();

export default defineConfig({
  base: "./",
  plugins: [
    kbHtmlPlugin(),
    kbWatchPlugin(),
    preact(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      manifest: {
        name: siteSnap.title,
        short_name: siteSnap.brandName,
        description: siteSnap.metaDescription,
        start_url: "./",
        scope: "./",
        display: "standalone",
        theme_color: "#0f161d",
        background_color: "#0f161d",
        icons: [
          {
            src: "./favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        globPatterns: ["**/*.{css,html,svg,woff2}", "assets/index-*.js", "assets/d3-graph-*.js", "assets/search-*.js", "data/manifest.json"],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => /\/assets\/.*\.js$/i.test(url.pathname),
            handler: "CacheFirst",
            options: {
              cacheName: `${siteSnap.id}-kb-chunks`,
              expiration: {
                maxEntries: 120,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: ({ url }) =>
              /\/data\/(notes|maps)\/.*\.json$/i.test(url.pathname) ||
              /\/data\/search-index\.json$/i.test(url.pathname),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: `${siteSnap.id}-kb-data`,
              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: ({ url }) => /\/assets\/.*\.(svg|png|jpe?g|webp)$/i.test(url.pathname),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: `${siteSnap.id}-kb-assets`,
              expiration: {
                maxEntries: 300,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/d3-")) {
            return "d3-graph";
          }
          if (id.includes("node_modules/minisearch")) {
            return "search";
          }
        },
      },
    },
  },
});
