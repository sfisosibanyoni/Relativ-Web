# Relativ Connect website

The finished site is in `dist`. It runs as static HTML, CSS and JavaScript with local images, a local typeface and a 24-second MP4. It needs no package installation. The project includes the generated HTML and the editable templates.

## Preview on a computer

From the extracted folder with Python 3 installed, run `python -m http.server 8080 --directory dist` and open [the local website](http://localhost:8080). On Windows, `py` can replace `python`. Use a web server because the site loads assets from the domain root.

## Editing

- Edit the service descriptions, campaign photo captions and results in `source/content.mjs`. Client logos are indexed in `source/clients.json`.
- Page templates, navigation, shared copy and metadata are in `source/build.mjs`. The legal text is in two HTML fragments in `source`.
- Regenerate the pages from the project root with `node source/build.mjs` using a recent Node.js version. Run `node source/verify.mjs` to check local paths, anchor targets and image counts.
- Styling and interactions live in `dist/main.css` and `dist/main.js`. These files and `dist/assets` stay in place during generation. Keep them when rebuilding.
- The web images are optimised copies. The brand and client logos are local. The white tagline is rendered dark on the light navigation background. The previous dark hero pattern appears in the footer.
- The opening portrait and four service illustrations were created for this website. The film uses existing campaign photography with an original instrumental score. The player loads the film on demand.
- DM Sans is included under the SIL Open Font Licence in `dist/assets/fonts/OFL.txt`.

## Hosting

Serve the contents of `dist` at the web root over HTTPS. Enable index.html in each directory. The media placement page is available at both /media-placement/ and /design-creative/ for compatibility. The canonical URLs and sitemap refer to www.relativconnect.com. Keep an export of the previous site before switching hosting.

## Git and hosting

The web root comes from the tracked `dist` directory. The existing cPanel deployment target is unchanged. Run `npm run build` to regenerate and validate the final HTML. Commit updated files under `dist` as well as the editable templates. The previous React app under `src` is retained for reference and is no longer used to build the site. The version before the redesign is preserved on branch `backup-live-2026-12-17`.

The enquiry form validates details and prepares a message in the visitor’s mail app. Copy brief also works for webmail. No form submissions are stored by the website.
