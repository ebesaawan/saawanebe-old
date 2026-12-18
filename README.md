# Saawan Ebe — Portfolio

First static visual baseline of the existing saawanebe.com portfolio. All eight published pages are included with the original responsive layout, text, imagery, inline SVGs and metadata. No Framer runtime or analytics scripts are required for the static pages.

## Preview
Enable GitHub Pages in Settings → Pages, deploy from the main branch, / (root). For local development, run `python3 -m http.server 8000` from this directory and open http://localhost:8000/.

## Structure
- index.html — Work homepage
- play/, about/ — art and biography
- cacoo/, backlog/, fieldwire/, struxhub/, type-aakriti/ — case studies
- css/ — extracted responsive layout styles per page, shared fonts and site overrides
- js/site.js — independent mobile navigation

## Before production cutover
- Images and fonts currently use the published Framer CDN URLs. Migrate images to local assets; verify the webfont license and self-host licensed fonts.
- Contact form is intentionally disabled in preview; the link opens the working original contact form. Connect a new static form service or approved email workflow before moving the domain.
- Fieldwire Vimeo players use their original video IDs.
- Original Framer motion effects are not fully reproduced; refine interactions when redesigning.
- Do not change DNS or cancel Framer until the preview and remaining dependencies are verified.
