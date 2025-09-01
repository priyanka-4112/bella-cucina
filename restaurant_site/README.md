# Bella Cucina — Restaurant Website (Static)

A ready-to-deploy, responsive restaurant website built with plain HTML, CSS and JavaScript. Includes:
- Home hero, highlights
- Filterable Menu grid + simple order preview
- About section
- Reservation form (Netlify Forms ready)
- Contact details + Google Maps embed

## 🔧 How to run locally
Just open `index.html` in any browser, or use a simple static server:

```bash
# Python 3
python -m http.server 8080
```

## 🚀 Deploy for free
Choose any one:

### Option A — Netlify (recommended, enables the reservation form)
1. Create a free account at Netlify and drag-and-drop this folder into the **Sites** page.
2. Netlify auto-builds and gives you a live URL instantly.
3. To enable **form submissions**, nothing else is needed — the `<form data-netlify="true">` works automatically.
4. Connect a custom domain: **Site → Domain settings → Add custom domain** and follow DNS steps.

Docs:
- Netlify custom domains: https://docs.netlify.com/manage/domains/get-started-with-domains/

### Option B — Vercel
1. Push this folder to a new GitHub repo.
2. Import the repo at vercel.com → it deploys in seconds.
3. Add a custom domain in **Project → Settings → Domains** and follow DNS/verification steps.

Docs:
- Add a custom domain on Vercel: https://vercel.com/docs/domains/working-with-domains/add-a-domain

### Option C — GitHub Pages
1. Create a repo and upload these files.
2. In repo **Settings → Pages**, select root or `/docs` folder.
3. It publishes at `https://<username>.github.io/<repo>` (subdomain).

## 🌐 About domains (important)
- Truly **free apex domains** are rare in 2025. Services like Freenom have exited the domain business.
- Best path: buy a cheap first-year domain (often ₹99–₹199) from a registrar (Namecheap, Porkbun, Hostinger, GoDaddy, etc.) and point it to Netlify/Vercel.
- **Students**: the GitHub Student Developer Pack includes **1 year free .me** at Namecheap and sometimes other promos (.tech etc.).

## ✏️ Customize quickly
- Edit text in `index.html`
- Update colors/sizing in `assets/style.css` (CSS variables at top)
- Modify menu data in `assets/script.js` (`menu` array)
- Replace images with your own (Unsplash links used as placeholders)

## 🧪 Claim as a portfolio project
It’s totally fine to present this as a **concept project** for a restaurant. Change the branding, copy, and menu to match your style.
