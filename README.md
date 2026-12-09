# Roots Three brand portal

Next.js App Router with React. The legacy corporate website has been removed. The brand portal has dedicated routes for its sections, shared navigation, animations, searchable guidelines and media downloads.

## Development

Use Node.js 22 or newer.

```sh
npm install
npm run dev
```

Production: `npm run build` then `npm start`. Vercel uses the Git integration and the Next.js framework preset. GitHub Actions validates production builds.

Brand imagery is in `public/assets`. Place the original manual at `public/roots-three-brand-manual.pdf` to enable hosted PDF downloads. The file is not currently tracked. Do not commit proprietary fonts unless licensed for distribution.
