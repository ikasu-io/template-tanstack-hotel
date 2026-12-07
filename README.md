# Berghaus Kargrat — a hotel website built with TanStack Start

> **Berghaus Kargrat is a fictional hotel.** Ferrin, the Ferrintal, the
> hosts and the guests are all made up. The site, its content and its
> images were generated with AI, and it is maintained with
> [Ikasu](https://ikasu.io), an AI content copilot for websites.
> Use it as a starting point for your own hotel, guesthouse or holiday let.

A website for a small mountain hotel: the rooms with a page each, the
kitchen, what to do in summer and winter, prices, how to book and how to
get there.

Built with [TanStack Start](https://tanstack.com/start), the stack many
AI site builders start from, and **prerendered**: every page is rendered
once at build time and written as a plain HTML file, so the site runs on
any static host and needs no server.

- TanStack Start (React 19, file-based routes in `src/routes/`), Vite 8,
  Tailwind CSS 4, a few [shadcn/ui](https://ui.shadcn.com) components on
  Radix (button, accordion, sheet)
- [Nitro](https://nitro.build) as the server build; prerendering writes
  every page to `.output/public`
- Photos as JPEG in `src/assets/`, turned into WebP in three widths at
  build time (`vite-imagetools`)
- No server code: no server functions, no login, no database. Booking
  works by email (a prepared `mailto:` link)

## Getting started

Needs Node.js 22.22 or newer.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in .output/public
npm run preview  # serve the build locally
```

## Where to change what

All texts are in `src/content/`, one file per page; the pages in
`src/routes/` only arrange them.

| To change … | Edit |
|---|---|
| Name, email, address, navigation, footer | `src/content/site.ts` |
| The home page, section by section | `src/content/home.ts` |
| A room: texts, size, features, prices | `src/content/rooms.ts` — one object per room |
| Add a room | one more object in `src/content/rooms.ts`; it gets its own page at `/rooms/<slug>` |
| Meals, the week's dinners, producers | `src/content/kitchen.ts` |
| Hikes and tours, summer and winter | `src/content/valley.ts` |
| Seasons, booking steps, getting here, questions | `src/content/stay.ts` |
| Photos and their alt texts | the JPEG in `src/assets/`, one line in `src/content/images.ts` |
| Colours and fonts | `src/styles.css` (the `@theme` block at the top) |

## How the pages become static

`vite.config.ts` turns on TanStack Start's prerendering:

```ts
tanstackStart({
  prerender: { enabled: true, crawlLinks: true, autoStaticPathsDiscovery: false },
  pages: [{ path: '/' }, { path: '/404', prerender: { outputPath: '/404.html' } }],
})
```

The build starts at `/`, renders it, follows every link on it, and so on
until it has every page. A new page is picked up as soon as something
links to it. Each page lands in `.output/public/<path>/index.html`, next to
the scripts, styles and images; `sitemap.xml` and `404.html` come with it.

Nitro also writes a server to `.output/server`. The static site doesn't
need it; it is there if you later add something that has to run on a
server.

## Deploying

Upload `.output/public` to any static host (Netlify, Cloudflare Pages,
GitHub Pages, your own server), with the build command `npm run build`.
Set your domain in `src/content/site.ts` (`url`) and in `vite.config.ts`
(`sitemap.host`).

## Using this for a real site

The images look real but were generated with AI, and the notice in the
footer is what labels them. If you publish a real site with them and
remove that notice, you may have to label them yourself, for example
under Article 50 of the EU AI Act. Replacing them with your own avoids the
question.

## Licence

MIT, see [LICENSE](LICENSE). Images: see [IMAGES.md](IMAGES.md).
