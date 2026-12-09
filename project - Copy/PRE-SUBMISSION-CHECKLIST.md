# Heavenly Moments — WDD231 pre-submission checklist

## Changes made in this revision
- Improved mobile navigation wrapping and desktop navigation sizing.
- Changed the gold accent to a darker value for improved text contrast on the cream background.
- Added visible keyboard-focus styling and reduced-motion support.
- Added a locally stored SVG favicon.
- Added category-specific WebP crops from the photographs embedded in the supplied promotional flyers; services and featured cards now use category-matched images rather than repeating the flyers.
- Added enquiry query-parameter mapping so links from services and featured cards preselect the corresponding form option. The selected experience name is also carried into the form and confirmation page.
- Added defensive JSON parsing in local storage and safer DOM rendering on the confirmation page and modal details.
- Added an attributions page and footer links.
- Updated the site plan to describe the implemented JSON-driven experiences, gallery, filters and actual CSS colour palette.
- Replaced generic Instagram homepage links with the Instagram profile handle shown in the supplied project. The generic Facebook homepage links were removed because an exact official page URL was not supplied.

## Items still requiring owner/course evidence
1. **Published canonical URL:** Add absolute `og:url` and `og:image` values to the home, services and contact pages after the final GitHub Pages/site URL is known. Relative values are deliberately not presented as canonical URLs.
2. **Facebook:** Add the verified Facebook business-page URL if the business has one.
3. **Image permissions:** The supplied flyers contain photographs, but the ZIP did not include photographer names or licence information. Confirm permission and add third-party photographer credits if required before public publication.
4. **HTML validation:** Run each HTML page through the W3C Nu HTML Checker and fix any reported errors.
5. **Lighthouse:** Run Lighthouse on the deployed site (mobile and desktop) and save the reports/screenshots required by the course rubric. A source ZIP cannot establish real Lighthouse scores.
6. **Responsive visual test:** Test at 320px, 375px, 768px, 800px and desktop widths; verify menu expansion, card layout, modal and form.
7. **Demonstration video:** Record the required demonstration showing local JSON fetch, async/await, try/catch, ES modules, filters, modal and local storage.

## Local testing
Serve the project through a local web server (for example, VS Code Live Server). Do not open the pages directly with `file://`, because browser module imports and `fetch()` require an HTTP server.
