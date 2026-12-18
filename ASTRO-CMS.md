# Astro + Pages CMS — development branch

The `astro-cms` branch is a working development prototype. The existing root HTML on `main` remains the published GitHub Pages site. No DNS or production deployment change is needed while reviewing this branch.

## Editing content
1. Open [Pages CMS](https://app.pagescms.org/) with your existing GitHub account.
2. If needed, grant the Pages CMS GitHub app access to the **saawanebe** repository. Select **ebesaawan/saawanebe** and choose **astro-cms**, not main.
3. Open **Homepage** to edit intro text and links, or **Case studies** to edit any of the five imported projects.
4. Use the content block picker to add, collapse, reorder or edit sections. An uploaded image takes precedence over an imported external source URL. The **Published** toggle controls whether a project appears in the built site, and **Homepage order** sorts cards.
5. Saving commits content to this branch. The preview workflow builds and stores a static preview artifact; it does not overwrite the live site.

The CMS uses JSON to avoid exposing MDX or component syntax to the editor. Astro renders the structured blocks and Markdown rich text. Section headings automatically generate the sticky contents navigation. Keep file names stable to preserve URLs.

## Local preview
Run `npm ci`, then `npm run dev` and open the URL Astro prints (normally http://localhost:4321/saawanebe/).
Use `npm run check:content` and `npm run build` to validate and build the site. Use `npm run preview` to check the static output including the copied About and Play pages.

## Next stage
The minimal editorial layout is intentionally provisional. Complete the homepage/case study design, review imported content and captions, supply the final wordmark and licensed fonts, move original media into uploads, confirm all videos and contact details, then publish the Astro build using GitHub Actions. When a custom domain is attached, set SITE_BASE=/ and update the site URL in astro.config.mjs. Do not move DNS or cancel Framer during this development preview.

The inherited About and Play static pages are preserved in the working build while their designs are pending.
