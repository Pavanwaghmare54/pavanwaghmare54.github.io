# Pavan Waghmare — Portfolio

A responsive React + Vite portfolio for Pavan Waghmare, Salesforce Engineer.

## Run locally

Requires Node.js 20.19+ or 22.12+ (Vite 8 requirement).

```sh
npm install
npm run dev
```

Before publishing, verify the LinkedIn and GitHub URLs and confirm client references are approved for public use. The resume buttons use the supplied original PDF at `public/Pavan_Waghmare_Resume.pdf`. Proprietary implementation details are omitted. Certification cards do not claim current standing. The overall IT experience figure was not in the supplied text and is therefore not shown. The contact form opens a prefilled email draft; the website does not send or store submissions.

## Build and preview

```sh
npm run lint
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deploy free with GitHub Pages

Create a **public** GitHub repository named `Pavanwaghmare54.github.io`. GitHub Pages is free for public repositories, and the published site URL will be `https://pavanwaghmare54.github.io/`. This project is configured for that root URL.

From the project directory, push the code to the new repository:

```sh
git init -b main
git add .
git commit -m "Publish portfolio"
git remote add origin https://github.com/Pavanwaghmare54/Pavanwaghmare54.github.io.git
git push -u origin main
```

The workflow in `.github/workflows/deploy.yml` builds the Vite site and deploys `dist/` automatically. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. Check the **Actions** tab for deployment status; after it succeeds, visit `https://pavanwaghmare54.github.io/`.

## Notes

- The default theme is dark; the theme switcher remembers the choice locally.
- Resume download uses the supplied original PDF; replace `public/Pavan_Waghmare_Resume.pdf` to update it.
- Replace `public/og-image.svg` with a current share image if desired; some social platforms may prefer a PNG or JPEG.
- Update metadata in `index.html` if the GitHub Pages URL or professional details change.
