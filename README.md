# engincanv.github.io

My personal site: plain HTML, CSS and a little JavaScript. No build step, GitHub Pages serves the files as they are (`.nojekyll`).

- `index.html`, `about.html`, `articles.html`, `404.html`: the site. Styles, script, fonts and images are in `assets/site/`. Browsers keep `site.css` and `site.js` for ten minutes, so after changing either one, raise the `?v=` number in every page that loads it.
- `key-and-play/`, `startup-tycoon/`: privacy policies of my games. They share the site styles in `assets/site/`. `app-ads.txt` is the AdMob verification file and has to stay at the root.
- `zamanin-izinde-kisa-turk-tarihi/`: a separate static project.
- Every other folder holds the posts of my old blog, frozen as HTML at their original addresses. New posts are on [Substack](https://engincanveske.substack.com).

`python3 tools/check-urls.py` checks that the old addresses still exist. Add `https://engincanv.github.io` to check the live site.

Font: Schibsted Grotesk, under the SIL Open Font License. `LICENSE.txt` belongs to the plainwhite theme that the old posts still use.
