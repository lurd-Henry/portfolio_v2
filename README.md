# Henry Blessing — Developer portfolio

Responsive React and TypeScript portfolio built with Vite. No backend is required.

## Run locally

```sh
npm install
npm run dev
```

Use Node.js 22. To verify the production build, run `npm run build` and
`npm run preview`.

## Deploy to Render Static Sites

In the existing Render static site's **Settings → Build & Deploy**, set:

| Setting | Value |
| --- | --- |
| Root Directory | Leave blank if `package.json` is at the repository root. Otherwise enter the project folder, such as `portfolio`. |
| Build Command | `npm install --include=dev && npm run build` |
| Publish Directory | `dist` |

Save the settings and trigger a new deploy. The build log should show Vite
generating `dist/index.html` and JavaScript files under `dist/assets/`.
Render must publish `dist`; publishing the repository root serves
`src/main.tsx` directly and causes the module MIME error.

Use Node.js 22. The portfolio uses hash routes, so no rewrite rule is needed.
The GitHub Pages workflow below is optional and is not used by Render.

## Deploy to GitHub Pages

1. Put the **contents** of this folder at the root of your GitHub repository.
   Include the hidden `.github/workflows/pages.yml` file.
2. In the repository, open **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
3. Push to `main`, or run **Deploy portfolio to GitHub Pages** from the Actions
   tab. If your default branch has another name, update the workflow trigger.
4. The workflow installs dependencies, builds the site, and publishes `dist/`.
   Open the deployment URL shown by the Pages action.

The MIME error occurs when the browser receives a TypeScript source file as a
module. GitHub Pages must serve the generated JavaScript and HTML in `dist/`.
The Vite configuration uses relative asset paths for repository subdirectories.
Do not publish the source `index.html` directly. If keeping this project in a
repository subfolder, set the workflow's npm steps to run in that folder and
change the artifact path to that folder's `dist` directory.

## Customize

Edit `src/data.ts` for profile details, experience, projects and technology
groups. The experience count remains editable sample content. The four featured
projects use live URLs and repository links from the public GitHub READMEs.
Their landing-page screenshots are stored in `public/project-shots/`.
Each project can have a `liveUrl`, `repoUrl`, and `screenshot` path.
Place screenshots in `public/` and use a relative path such as
`./project-shots/my-project.png`.

Click a project image to open its live link. Quick preview opens a mini browser
over the page, and Case study opens a dedicated view. External sites must allow
iframe embedding for previews to work. Technology icons reveal their names on
hover or keyboard focus. Lagos Legends currently displays its sign-in page
in the captured thumbnail. Project screenshots can be replaced with gameplay
captures when available.
