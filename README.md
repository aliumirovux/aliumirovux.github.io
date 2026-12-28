# Ali Umirov — Portfolio

Personal portfolio of **Ali Umirov**, Product Experience | Fintech | AI Enthusiast.

🔗 **Live:** https://aliumirov.uz

---

## About

A single-page, responsive portfolio built as a self-contained static site and
hosted on **GitHub Pages**. It presents work, impact metrics, experience, and
recommendations, with a trilingual interface (**English · Русский · Oʻzbek**)
and a dark theme.

## Features

- **Trilingual UI** — instant EN / RU / UZ switching, no reload
- **Auto-updating experience** — job durations and total years of experience are
  calculated live from start dates (no manual editing needed)
- **Case studies** — expandable project modals with process and outcomes
- **Recommendations** — real recommendations from colleagues
- **Responsive** — desktop, tablet and mobile
- **Accessible** — semantic HTML, ARIA labels, keyboard-friendly navigation
- **SEO & social ready** — Open Graph / Twitter cards and JSON-LD structured data
- **Analytics** — Yandex Metrica (Webvisor session replay, click & scroll maps); traffic sources via `?utm_source=`, plus custom goals for clicks, section views, dwell time and scroll depth

## Tech

- Plain **HTML, CSS, JavaScript** — no framework, no build step
- Google-quality typography via self-hosted **Geist** font
- Deployed on **GitHub Pages**

## Project structure

```
.
├── index.html              # semantic markup (styles & script external)
├── css/
│   └── styles.css          # design tokens, layout, components, responsive, motion
├── js/
│   └── main.js             # i18n, nav & scroll-spy, auto durations, modals, UI
├── og-image.png            # social share preview card (1200×630)
├── 404.html                # custom not-found page (served by GitHub Pages)
├── robots.txt / sitemap.xml # crawler hints for search engines
├── assets/
│   ├── cv/                 # CV as PDF (en / ru / uz), printed from #cv
│   ├── fonts/              # Geist font (400/500/600/700)
│   └── img/
│       ├── ali.webp        # profile photo
│       ├── favicon.png
│       ├── logo-dark.webp / logo-light.webp
│       ├── team/          # recommendation avatars
│       ├── tools/         # skill / tool icons
│       └── work/          # case-study covers + per-project galleries (wallet/, social/, imarket/, ds/)
├── README.md
├── LICENSE
└── .gitignore
```

> Assets were extracted from inline base64 into `assets/`, and the CSS and JS
> were split into `css/styles.css` and `js/main.js`, so each concern lives in its
> own file and the browser can cache styles, scripts, images and fonts separately.

## Local preview

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

Pushing to the `main` branch of `aliumirovux/aliumirovux.github.io`
automatically publishes to https://aliumirov.uz via GitHub Pages.

## Contact

- LinkedIn — https://www.linkedin.com/in/aliumirov/
- Telegram — https://t.me/aliumirov
- Email — aliumirov.me@gmail.com

## License

Code is released under the [MIT License](LICENSE).
Personal content, copy, images and brand assets are © Ali Umirov and are not
covered by the MIT license.
