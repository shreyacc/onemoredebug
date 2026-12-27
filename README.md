# One More Debug

A free static site on GitHub Pages. No build step, no dependencies, no paid services.

Live at https://shreyacc.github.io/onemoredebug/

---

## Brand

**Direction: Blueprint.** A dark engineering notebook — graph paper under everything, ink-blue
for anything that progresses, annotation red for entry markers and labels. The theme is
*1% better every day*, so the signature element is a bar that fills: on the home page it shows
how far through the year today is, which resets every January and starts stacking again.

### Colours

| Token | Hex | Used for |
| --- | --- | --- |
| `--canvas` | `#0D1320` | Page background (the paper) |
| `--grid` | `#1A2335` | Graph-paper lines, 22px squares |
| `--surface` | `#141C2B` | Cards, code blocks |
| `--raised` | `#1A2335` | Hover states, inline code |
| `--border` | `#2B3851` | Hairline rules |
| `--border-hi` | `#3A4A6B` | Stronger rules, link underlines |
| `--ink` | `#E8EDF5` | Body and heading text |
| `--muted` | `#93A1B8` | Secondary text, captions |
| `--blue` | `#7FB0F0` | Links, progress, the accent |
| `--blue-hi` | `#A9CBFA` | Link hover, inline code text |
| `--red` | `#FF8F7F` | Entry numbers, eyebrow labels |
| `--green` | `#5FD39B` | Reserved for success states |

Every text colour clears WCAG AA against the canvas, and most clear AAA. If you add a colour,
check it the same way before using it for text.

### Type

- **IBM Plex Sans** (400/500/600) for prose and headings — technical without being cold.
- **IBM Plex Mono** (400/500) for the logo, navigation, labels, captions and code.

Both load from Google Fonts. The rule of thumb: anything that is *data* (a number, a label,
a file name, an entry marker) is mono; anything you *read* is sans.

### Writing conventions

- Section labels use the `eyebrow` class and read like a code comment: `// entry 01`.
- Cards carry a two-digit number in a `num` span.
- Lowercase in mono contexts, sentence case in prose.

---

## Folder layout

```
index.html           Home page
pages/               One HTML file per page
assets/style.css     All styling, colours defined at the top
assets/site.js       Menu list and the 1% meter
assets/favicon.svg   Tab icon (grid fill: graph-paper squares filling in)
assets/favicon-32.png     PNG fallback for older browsers
assets/apple-touch-icon.png  iOS home-screen icon
media/               Images and videos
.nojekyll            Serve the files as they are
```

## Add a page

1. Copy `pages/about.html` to `pages/your-page.html`. Change the `<title>`, the
   `eyebrow` line and the body text.
2. Open `assets/site.js` and add one line to `PAGES`:
   `{ title: "your page", href: "pages/your-page.html" },`
3. Optional: add a card for it on `index.html`, with the next number in the `num` span.

Nothing else needs touching — the menu and footer build themselves on every page.

## Embed images and videos

Full examples live on the Media page. In short:

- **Image:** `<img src="../media/photo.jpg" alt="Description" loading="lazy">`
  (drop the `../` on the home page)
- **Local video:** `<video controls src="../media/demo.mp4"></video>`
- **YouTube / Vimeo:** an `<iframe>` inside `<div class="video">`, which keeps it 16:9 on phones

Keep video files small or host them on YouTube or Vimeo. GitHub Pages is built for pages,
not large media files.

## Publish an update

**In the browser:** open the repo, click the file you changed, click the pencil icon, paste
the new content, and commit. Pages redeploys in about a minute.

**On the command line:**
```bash
git add .
git commit -m "Describe the change"
git push
```

## Connect onemoredebug.com later

1. Buy the domain from any registrar.
2. In the repo: Settings → Pages → Custom domain. Enter `onemoredebug.com` and save.
   GitHub writes a `CNAME` file for you.
3. At the registrar's DNS settings, add:
   - four `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - one `CNAME` record for `www` → `shreyacc.github.io`
4. Wait for DNS to propagate, then tick **Enforce HTTPS** in the Pages settings.

Check those IP addresses against GitHub's current docs ("Managing a custom domain for your
GitHub Pages site") before you set them, since they can change.

Every link in the site is relative, so it works at both addresses with no code changes.
