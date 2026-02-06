# Milwaukee United Handball Club — Simple Website

This is a lightweight static website (HTML/CSS/JS) designed for:
- Introducing team handball
- Posting updates + upcoming events
- Collecting donations (links)
- Sponsorship page + inquiry form

## Quick start (local)
Open `index.html` in a browser, or run a tiny server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000

## Updating content
- Events: `content/events.json`
- Posts / News: `content/posts.json`
- Global settings (email, donate links): `assets/site.json`

## Contact form
The contact form is configured for **Netlify Forms**. If you host elsewhere:
- Replace the form handler or integrate a service (Formspree, Basin, etc.).

## Deploy options
### Option A: Netlify (recommended)
1. Create a new Netlify site from your GitHub repo (or drag & drop the folder).
2. Netlify will host it and capture form submissions automatically.

### Option B: GitHub Pages
1. Put these files in a repo.
2. Enable Pages on the `main` branch.
3. Use an external form provider for contact messages.

## Next upgrades (optional)
- Add a proper CMS (Decap/Netlify CMS) so you can edit posts in a web UI.
- Add a real donation processor (Stripe/PayPal buttons) and a recurring giving option.
- Add a photo gallery from tournaments.


## Gallery
- Page: `gallery.html`
- Data: `content/gallery.json`
- Images: add JPG/PNG files in `assets/img/gallery/` and reference them in `content/gallery.json`.
- The page also embeds the Facebook Page Plugin to show your latest posts.
