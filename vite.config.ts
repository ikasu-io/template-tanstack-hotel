import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import { imagetools } from 'vite-imagetools'

// TanStack Start renders each page on the server; with `prerender` it does
// so once at build time and writes the HTML of every page to .output/public.
// `crawlLinks` follows the links on each page, so a new page is found as
// soon as something links to it. Nitro builds the server next to it
// (.output/server); the static pages in .output/public are all the site needs.
export default defineConfig({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    // Photos in src/assets/ → WebP in three widths (see src/content/images.ts)
    imagetools(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // Start at "/" and follow links only. Route discovery would add
        // index routes a second time with a trailing slash ("/rooms/").
        autoStaticPathsDiscovery: false,
      },
      pages: [
        { path: '/' },
        // The not-found page as 404.html, which static hosts serve for
        // any address that has no page.
        { path: '/404', prerender: { outputPath: '/404.html' }, sitemap: { exclude: true } },
      ],
      sitemap: { enabled: true, host: 'https://kargrat.example' },
    }),
    nitro(),
    viteReact(),
  ],
})
