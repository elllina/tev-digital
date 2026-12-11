# TEV Technology Local Preview

This folder is an isolated working copy. The original HTTrack source under `orisa-html-demo.pages.dev/` was not modified.

## Selected pages

- `/index.html` — exact copy of `index-4.html`
- `/about.html` — exact copy of `about-4.html`
- `/services.html` — exact copy of `services-4.html`
- `/services-details.html` — exact copy of `services-details-4.html`
- `/contact.html` — exact copy of `contact-1.html`

The original numbered filenames are also retained as aliases. The selected preview files and source files are byte-for-byte identical.

## Run locally

Open http://localhost:8080 after starting the local server:

`python -m http.server 8080`

## Inspection notes

- The selected pages preserve the original template design and animations.
- No TEV branding, content, contact details, or page text have been substituted.
- The preview is ready for section/content review before WordPress conversion.
- HTTrack reports 404 references for six Font Awesome duotone/thin/v4 compatibility font files; these optional variants do not affect the selected page structure.
- `hts-cache/`, `hts-log.txt`, and root mirror metadata remain outside this preview folder.
- No deployment or WordPress changes were made.
