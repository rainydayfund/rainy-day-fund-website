# Rainy Day Fund website

This repository contains the static website for Rainy Day Fund. The files in `site/` are ready to serve. The site uses HTML, CSS, and JavaScript, with no build step or database.

## Get the files and preview

From the GitHub repository, use **Code → Download ZIP**, or clone it with Git:

```sh
git clone https://github.com/gabriellhastings/rainy-day-fund-website.git
cd rainy-day-fund-website
python3 -m http.server 8000 --directory site
```

Open `http://localhost:8000/`. Run `git pull` from the checkout to get later updates. The repository is publicly accessible.

## File guide

| File | Purpose |
| --- | --- |
| [`site/index.html`](site/index.html) | Homepage with the performance loop, Music, Shows, and Contact |
| [`site/press.html`](site/press.html) | Band bio, press photos, performance clips, and booking |
| [`site/show-carport-coffee.html`](site/show-carport-coffee.html) | Archived Carport Coffee show and flyer |
| [`site/links.html`](site/links.html) | Compact band link page |
| [`site/merch.html`](site/merch.html) | Coming-soon merch page |
| [`site/band.html`](site/band.html) | Legacy band URL that opens the bio on Press |
| [`site/styles.css`](site/styles.css) | Shared layouts, typography, responsive sizing, and social icons |
| [`site/hero.js`](site/hero.js) | Chooses the desktop or phone video and controls playback |
| [`site/reel.js`](site/reel.js) | Opens the linked performance reels on demand |
| [`site/gallery.js`](site/gallery.js) | Rotates the press photos and opens the photo and flyer viewer |
| [`site/sections.js`](site/sections.js) | Highlights the current homepage section and reveals content on scroll |
| [`site/press.js`](site/press.js) | Enables Print / Save PDF on Press |
| [`site/robots.txt`](site/robots.txt) | Crawler rules for the private review build |
| [`site/assets/`](site/assets/) | Website-ready video, photography, wordmarks, icons, and share card |
| [`site/vendor/photoswipe/`](site/vendor/photoswipe/) | Local PhotoSwipe library and its license |
| [`tools/build_share_card.py`](tools/build_share_card.py) | Optional Pillow utility for making a social share card |
| [`tools/robots.public.txt`](tools/robots.public.txt) | Crawler rules template for an approved public launch |

The [assets folder](site/assets/) uses descriptive names. `rainy-day-performance*.mp4` contains the silent desktop and phone hero edits. `performance-still*.webp` supplies the matching fallback images. `full-band-cover.webp` and `lometa-cover.webp` are Music card covers. `band-bass.webp` is the Contact backdrop, and `carport-flyer.webp` is the archived show artwork. `wordmark*.webp`, `rainy-day-icon*.png`, and `rainy-day-share.jpg` are the band lettering, browser icons, and social share image.

[Press photos](site/assets/portraits/) are named by subject. The `-small` and `-thumb` files are responsive versions of the matching images. The repository carries the processed images and video used by the site.

## Hosting

Use `site/` as the output directory on a static host. The [ChatGPT Sites review](https://rainy-day-fund-review.gabriellhastings.chatgpt.site/) is deployed separately and requires sign-in. Git pushes update this repository. The current pages and crawler rules are configured for review. Before a public launch, update the crawler rules, page indexing directives, and absolute share-image URL for the chosen domain.
