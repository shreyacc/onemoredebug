# One More Debug website

A free static site hosted on GitHub Pages. No build step, no paid services.

## Folder layout

```
index.html          Home page
pages/              One HTML file per page (about.html, media-demo.html, ...)
assets/style.css    Look and feel
assets/site.js      Menu. Add new pages to the PAGES list here.
media/              Put images and videos here
.nojekyll           Tells GitHub Pages to serve the files as they are
```

## Add a page

1. Copy `pages/about.html` to `pages/your-page.html` and change the `<title>` and the text.
2. Open `assets/site.js` and add a line to `PAGES`:
   `{ title: "Your page", href: "pages/your-page.html" },`
3. Optional: add a card for it on `index.html`.

## Embed images and videos

- **Image:** `<img src="../media/photo.jpg" alt="Description">` (use `src="media/photo.jpg"` on the home page)
- **Local video:** `<video controls src="../media/demo.mp4"></video>`
- **YouTube / Vimeo:** wrap an iframe in `<div class="video">`. The full example is on the Media demo page.

Keep videos small (a few tens of MB) or host them on YouTube or Vimeo, because GitHub Pages has size limits.

## Publish for free (GitHub Pages)

Once you have connected GitHub in claude.ai (or if you prefer doing it yourself), use either method:

**Option A: upload in the browser (no tools needed)**
1. Go to https://github.com/new while signed in as `shreyacc`.
2. Repository name: `onemoredebug`. Set it to Public. Click Create repository.
3. Click "uploading an existing file", drag in everything inside this folder (including the hidden `.nojekyll` file and the `media` and `pages` folders), then Commit changes.

**Option B: command line**
```bash
cd onemoredebug
git init -b main
git add .
git commit -m "Initial One More Debug site"
gh repo create shreyacc/onemoredebug --public --source=. --push
```

**Turn on Pages (both options)**
1. In the repo, go to Settings → Pages.
2. Under Build and deployment, set Source to "Deploy from a branch", Branch to `main`, folder `/ (root)`, then Save.
3. After about a minute the site is live at **https://shreyacc.github.io/onemoredebug/**

## Connect your domain later (onemoredebug.com)

1. Buy `onemoredebug.com` from any registrar.
2. In the repo: Settings → Pages → Custom domain. Enter `onemoredebug.com` and Save. GitHub creates a `CNAME` file for you.
3. At your registrar's DNS settings, add:
   - Four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - A `CNAME` record for `www` pointing to `shreyacc.github.io`
4. Wait for DNS to propagate (up to a few hours), then tick "Enforce HTTPS" in the Pages settings.

Check these IP addresses against GitHub's current docs ("Managing a custom domain for your GitHub Pages site") before you set the DNS records, since they can change.

Since all links in the site are relative, the same site works at the default GitHub address and at your custom domain with no code changes.
