# Susan Nyambura Kuria — Portfolio Website (`mouldershub.com`)

Responsive executive portfolio website for **Susan Nyambura Kuria** (Commercial Growth, Marketing & Operations Strategist), hosted via **GitHub Pages**.

## Project Structure

- `index.html` — Main responsive website markup
- `styles.css` — Layout, typography, color theme, responsive & print styles
- `script.js` — Mobile navigation, active section indicator, scroll animations, copy-to-clipboard, and Email / WhatsApp enquiry actions
- `assets/susan-kuria-portrait.jpg` — Portrait photograph
- `assets/favicon.svg` — Site favicon (`SK` monogram)
- `Susan_Kuria_Executive_CV.pdf` — Downloadable 2-page Executive CV

## Preview Locally

Open `index.html` directly in any web browser, or run a simple local web server inside this folder.

## Connecting `mouldershub.com` to GitHub Pages

Once Safaricom Cloud Services restores your `mouldershub.com` domain registration and DNS management (Ticket `#911175`):

1. In your domain DNS manager, add **4 `A` records** for the apex domain (`@` / `mouldershub.com`) pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. Add a **`CNAME` record** for `www` pointing to `snyamburakuria.github.io`.
3. In this GitHub repository, open **Settings → Pages → Custom domain**, enter `mouldershub.com`, click **Save**, and enable **Enforce HTTPS** once DNS verification completes.
