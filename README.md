# Runjuan (Jake) Zhu — Personal Portfolio

A single-page, fully static portfolio site built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no npm.

## File Structure

```
/index.html              ← all page content lives here (edit text directly)
/css/style.css           ← all styles (colors, layout, responsive breakpoints)
/js/main.js              ← hamburger menu, smooth scroll, fade-in animations
/assets/resume.pdf       ← PLACEHOLDER — replace with your real resume
/assets/pinn-paper.pdf   ← PLACEHOLDER — replace with your real paper
/assets/figures/fig1.png ← PLACEHOLDER — replace with paper figure 1
/assets/figures/fig2.png ← PLACEHOLDER — replace with paper figure 2
```

## Preview Locally

Just double-click `index.html` (or right-click → Open with → your browser). No server or installation needed.

## Editing Content

All text lives in `index.html`, organized by clearly marked HTML comments — search for:

- `NAVIGATION` · `HERO SECTION` · `ABOUT SECTION` · `EXPERIENCE SECTION`
- `FEATURED RESEARCH SECTION` · `PROJECTS SECTION` · `SKILLS SECTION`
- `EDUCATION SECTION` · `FOOTER`

**Update your links:** search `index.html` for `TODO` — there are placeholder GitHub (`https://github.com/your-username`) and LinkedIn (`https://www.linkedin.com/in/your-profile`) URLs in both the hero and the footer.

**Accent color:** change `--accent` at the top of `css/style.css` (currently electric lime `#C6F432`). An alternate teal (`#14E0C8`) is on the commented-out line directly below it — swap which line is commented to compare. All glows and tints track `--accent` automatically.

## Replacing Placeholder Files

Keep the same filenames and locations, and no HTML changes are needed:

| Placeholder | Replace with |
|---|---|
| `assets/resume.pdf` | Your resume PDF |
| `assets/pinn-paper.pdf` | Your PINN paper PDF |
| `assets/figures/fig1.png` | Paper figure 1 (PNG/JPG\*; landscape ~900×560 looks best) |
| `assets/figures/fig2.png` | Paper figure 2 |

\* If you use `.jpg`, update the two `<img src="assets/figures/...">` paths in `index.html`. You can also edit the figure captions there (`<figcaption>` tags).

## Deploying

### Option A — GitHub Pages

1. Create a new repository on GitHub (e.g., `portfolio` — or `your-username.github.io` to get the root URL).
2. Upload all files/folders, keeping the structure intact. Either drag-and-drop on github.com ("Add file → Upload files"), or from this folder:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, choose `main` branch and `/ (root)` folder, then Save.
4. Wait ~1 minute. Your site is live at `https://your-username.github.io/portfolio/` (or `https://your-username.github.io/` if you named the repo that).

### Option B — Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free, can use your GitHub account).
2. Easiest path: **Add New → Project**, import the GitHub repo from Option A, leave Framework Preset as **Other**, and click **Deploy**.
   - Or without GitHub: install the CLI (`npm i -g vercel`) and run `vercel` from this folder.
3. Your site is live at `https://your-project.vercel.app`. Every push to the repo redeploys automatically.

## Notes

- The only external dependency is a single Google Fonts link (Space Grotesk for headings, Inter for body, JetBrains Mono for labels/metrics); the site falls back to system fonts offline.
- Smooth scrolling, the mobile menu, and fade-in animations are in `js/main.js`; animations respect the user's reduced-motion setting.
