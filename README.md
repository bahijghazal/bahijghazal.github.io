# bahijghazal.github.io

My portfolio: one main page and a page for each project. Built with [Astro](https://astro.build), with no UI framework.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
npm run preview  # shows the finished site
```

Copy `.env.example` to `.env` and fill in the contact address. Without it, the Email link is left out.

## Where things are

- `src/pages`: the main page, the project pages and the 404 page
- `src/components/home`: the sections of the main page
- `src/data`: links, education and skills
- `src/diagrams`: the system drawings
- `src/scripts`: the interactive parts
- `src/styles`: the styles, loaded in the order given in `index.css`
- `public`: the CV, the icon and the picture used when the site is shared
