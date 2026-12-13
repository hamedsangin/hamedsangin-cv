# hamedsangin.cv

Personal academic and portfolio website for **Hamed Sangin** — interdisciplinary researcher in sustainable energy, environmental engineering, sustainable architecture, Nature-based Solutions (NbS), and building performance simulation.

## Structure

Zero-build, fast-loading static site ready for **GitHub Pages** or **Cloudflare Pages**:

- `index.html` — Semantic HTML5, SEO meta tags, Open Graph cards, and JSON-LD `Person` schema
- `styles.css` — Vanilla CSS editorial design system with light/dark themes and print stylesheet
- `data.js` — Single structured file holding all bio, projects, publications, education, skills, awards, peer review, and profile links
- `app.js` — Theme switcher, interactive publication tabs/filters/search, one-click citation & email copy, and scroll spy
- `assets/` — Downloadable CV PDF (`Hamed_Sangin_CV.pdf`) and optimized hero visuals (`daylight-study.webp` / `.jpg`)
- `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `favicon.svg` — Static hosting & SEO configuration

## Updating Content

Edit `data.js` to add new publications, update roles, or set your direct LinkedIn profile URL (`profile.links.linkedin`).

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