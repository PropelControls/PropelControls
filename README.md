# Propel Controls website

The six pages are static HTML. No build or package installation is required to publish them. For local preview, run `python3 -m http.server 8000` (macOS/Linux) or `py -3 -m http.server 8000` (Windows) from the repository root, then open `http://localhost:8000/`. Use a local web server so root-relative Home and logo links work correctly.

## Where to edit

| Change | Location |
| --- | --- |
| Page content | Edit the relevant HTML file in the root folder. Home is `index.html`. Section comments identify each content block. |
| Colours and spacing | Start with `:root` at the top of `style.css`. |
| Buttons, navigation and hero images | CSS sections 01–03 |
| Introductions and individual page layouts | CSS sections 04–10 |
| Closing images, uniform logos and footer | CSS sections 11–13 |
| Alternating backgrounds | CSS section 14 |
| Mobile menu and Escape key | `script.js` |
| Images and logo artwork | `assets/` |

## Shared styles

Use `--section-tint` for the pale background and `--body-ink` for secondary text. The desktop container uses `--content-width`. Small screens use `--mobile-gutter`. The common title sizes are `--hero-title-size` and `--section-title-size`. Some pages have specific sizes for longer headings.

Keep the hero as the first section of `main` and the photographic call to action last. Add content sections between them as direct children of `main`. Their backgrounds alternate automatically. Use the existing `section-container` class to align content. Edit the relevant CSS section in place to keep related desktop and mobile rules together.

To change a hero photo, update the image source and alternative text in its HTML page. To change a closing photo, find the page's `--scene` in section 11. Section 12 places the original logo and slogan over uniforms. If a photo changes, check the placement at desktop and mobile widths. Keep control displays unbranded.

## Shared navigation and footer

1. Edit `components/header.html` or `components/footer.html`. Keep the navigation's `data-page` attributes and the footer's `YEAR_PLACEHOLDER`.
2. From this directory run `python3 sync-layout.py` on macOS or Linux, or `py -3 sync-layout.py` on Windows. The Windows shortcut `build-site.ps1` runs the same script. Python 3.8 or newer is sufficient.
3. Review the changed HTML pages and include them with the templates when publishing.

The script refreshes only the header and footer, marks the current page and fills in the year. It leaves each page's main content intact. For a phone or email change, also update the direct contact block in `contact.html`.

## Before publishing

- Check the navigation, hero crops and closing banners in a wide window and at phone width. Open the expandable items on Solutions and Technology.
- The contact form posts directly to Formspree. Use a hosted test page for delivery checks. Submitting a valid enquiry sends real data.
- Keep `CNAME` for the GitHub Pages custom domain. Publish the files at the site root with their existing paths and filename capitalisation. Use Git history for earlier versions.
