# Taiao Huru Huri – static website

Plain HTML + CSS + a little vanilla JavaScript. No build step, no frameworks, no database.
The only third-party code is [PhotoSwipe](https://photoswipe.com) (MIT) for the gallery lightbox, bundled locally in `assets/vendor/photoswipe/`.

## 1. First-time setup: download the images

The images and PDFs still live on the old Drupal site. While it is online, run this once from this folder:

    python3 tools/download-images.py

It fetches every image/PDF into `images/` and `downloads/` (skips files already present). Then open `index.html` in a browser to check everything.

## 2. Folder structure

    index.html, about.html, services.html,
    resources.html, contact.html, 404.html     Single pages
    blog/                index.html + one .html file per post
    galleries/           index.html + one .html file per gallery
    case-studies/        index.html (also holds the testimonials) + one file per case study
    assets/css/style.css All styling (colours/fonts are variables at the top)
    assets/js/main.js    Mobile menu + lightbox setup
    assets/vendor/       PhotoSwipe
    images/              Logo, page images, blog, case-study and gallery photos
    downloads/           PDFs
    _redirects           Cloudflare Pages: old Drupal URLs -> new pages
    sitemap.xml, robots.txt
    tools/               One-off migration helper (can be deleted afterwards)

Links are relative, so the site works opened straight from disk or hosted anywhere.

## 3. Everyday edits

* **Change text:** open the page in any editor and edit the HTML. Reo paragraphs use `<p class="reo">`; bilingual list items put the reo in an `<em>` after the English.
* **Change colours/fonts:** edit the variables at the top of `assets/css/style.css`. Header background image: set `--header-bg-image`.
* **Add a gallery photo:** copy an `<a href="…"><img …></a>` line in the gallery page and point it at your new file in `images/galleries/…`. No width/height needed – the lightbox measures the image itself. Any container with `class="pswp-gallery"` gets a lightbox.
* **Add a blog post / case study / gallery:** copy an existing file in that folder, edit it, then add a card for it to that section's `index.html`. Also add the URL to `sitemap.xml`.
* **Changing the menu:** the header/footer are repeated in every file (that's the trade-off of plain HTML). Use find-and-replace across the folder in your editor.
* Tip: resize photos to ~1600px wide before adding them (keeps pages fast).

## 4. Contact form

Static hosting cannot send email by itself. In `contact.html`, replace `https://formspree.io/f/YOUR_FORM_ID` with your own form endpoint (Formspree, Web3Forms, Getform, a Cloudflare Pages Function, …). The field names are `name`, `email`, `subject`, `message`.

## 5. Hosting

**Cloudflare Pages:** connect the repo (or upload the folder), no build command, output directory `/`. `_redirects` is picked up automatically.
**GitHub Pages:** push to a repo and enable Pages. Add a `CNAME` file containing `thh.co.nz` for the custom domain. GitHub Pages ignores `_redirects`, so old Drupal URLs will 404 there.

## Notes

* Removed because they need a server: user login, site search, blog comments.
* Some images have an empty `alt=""` because the original site had no description for them – add descriptions where you can.
* The testimonials are on the Case studies page (as on the original site).
