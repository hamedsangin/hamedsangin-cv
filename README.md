# hamedsangin.cv

Personal academic and portfolio website for **Hamed Sangin** — interdisciplinary researcher in sustainable energy, environmental engineering, sustainable architecture, Nature-based Solutions (NbS), and building performance simulation.

## Structure

Zero-build, fast-loading static site ready for **GitHub Pages** or **Cloudflare Pages**:

- `index.html` — Semantic HTML5, SEO meta tags, `hreflang` alternates, Open Graph cards, and JSON-LD `Person` schema
- `styles.css` — Vanilla CSS editorial design system with light/dark themes, Persian `Vazirmatn` typography, full RTL mirroring, and print stylesheet
- `data.js` — Canonical CV links, DOIs, publications, peer review journals, certificates, and skills
- `i18n.js` — Complete 5-language localization (`en`, `it`, `de`, `fr`, `fa`) with direct link support (`?lang=en|it|de|fr|fa`)
- `app.js` — Language & theme switchers, interactive publication tabs/filters/search, one-click citation & email copy, and scroll spy
- `assets/` — Downloadable CV PDF (`Hamed_Sangin_CV.pdf`) and optimized hero visuals (`daylight-study.webp` / `.jpg`)
- `fa/` — Dedicated pre-rendered Persian RTL SEO landing page (`hamedsangin.cv/fa/`)
- `tools/` — Zero-install, 100% client-side Building Science Web Tools Lab (`/tools/`, `/tools/epw-analyzer/`, `/tools/iran-epw/`, `/tools/daylight-wwr/`, `/tools/uhi-pv-estimator/`, `/tools/pcm-selector/`)
- `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg` — Static hosting, SEO & AI-search configuration

## Updating Content

Edit `data.js` for new publications, DOIs, or links, and `i18n.js` to adjust copy in English, Italian, German, French, or Persian.

## Local Preview

```bash
python3 -m http.server 8080
```

## Deploying to `hamedsangin.cv` (from ola.cv)

> **Note on `ola.cv` status:** Newly registered `.cv` domains on `ola.cv` typically take **2–5 hours** to switch from `inactive` to `active`. Once active, configure DNS records or custom nameservers (do **not** use the *Redirects* tab for hosting — Redirects only forward visitors to another URL).

### Option A: GitHub Pages (Direct from this repository)

1. Push this repository to `github.com/hamedsangin/hamedsangin-cv`.
2. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`**.
3. The included `CNAME` file sets the custom domain to `hamedsangin.cv`.
4. In `ola.cv` → **DNS Management** for `hamedsangin.cv`, add these records:
   - **A** records for `@` (root):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME** record for `www` → `hamedsangin.github.io`
5. Once DNS propagates, check **Enforce HTTPS** in GitHub Pages settings.

### Option B: Cloudflare Pages (Recommended for global edge CDN & free SSL)

1. Add `hamedsangin.cv` to a free Cloudflare account and copy the two assigned Cloudflare nameservers.
2. In `ola.cv`, disable DNSSEC (if enabled) and replace the domain's **Nameservers** with Cloudflare's two nameservers.
3. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git** → select `hamedsangin/hamedsangin-cv`:
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `/`
4. Under the Pages project's **Custom domains**, add `hamedsangin.cv` and `www.hamedsangin.cv`.