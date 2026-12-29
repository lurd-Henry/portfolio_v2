# Developer portfolio

A responsive, frontend-only portfolio built with React, TypeScript, and Vite.

## Run locally

Install Node.js 20.19+ or 22.12+, then run these commands from this folder.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and serve a production build, run
`npm run build` followed by `npm run preview`. Deploy the resulting `dist/`
folder to any static host. Hash-based routes work without server rewrites.

## Customize

Edit `src/data.ts` to replace the sample name, email, location, experience,
technologies, and projects. The project count updates automatically. Each
project accepts an optional `liveUrl` and `screenshot`. Put screenshots in
`public/` and use a path such as `./my-project.png`. Without these fields,
the portfolio uses its built-in interactive sample demos and illustrated
project screens. Project stack labels describe the sample case studies.

Click a project image to open its live link in a new tab. Quick preview opens
an interactive mini browser over the current page. Case study opens a
dedicated detail view. External sites must allow iframe embedding for their
quick previews to load. The external-link button remains available if a site
blocks embedding.

The sample contact button opens the visitor's email application. No backend,
database, or email service is required.
