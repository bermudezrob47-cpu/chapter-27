# The Multiverse of You · Chapter 27

A birthday present in the form of a small movie. Plain HTML, CSS and JavaScript:
no build step, no server code, no paid services. It runs anywhere that serves static
files, and it is set up for **GitHub Pages**.

```
site/                    <- this folder is the whole website (the repo root)
  index.html
  css/style.css
  js/content.js          <- ALL the words live here (edit this one)
  js/app.js              <- builds the page and runs every interaction
  js/audio.js            <- theme song (YouTube) + built-in score + sound effects
  js/fx.js               <- starfield, confetti, fireworks
  assets/photos/         <- optimized photos + manifest.js (generated)
  assets/og.jpg          <- link-preview card (no photos on it)
  .nojekyll              <- tells GitHub Pages to serve files as they are
```

The original photos and the photo tool live one level up (`../originals`, `../tools`)
and are **not** part of the website.

---

## 1. Preview it on your computer

From the `site` folder:

```powershell
python -m http.server 8827
```

Then open http://127.0.0.1:8827. (Opening `index.html` by double-clicking also
mostly works, but a local server is closer to the real thing.)

> **Theme song on your computer:** YouTube refuses to play this video when the page is
> served from `localhost` / `127.0.0.1` (it reports error 150). The site notices and
> plays its own built-in score instead. Once the site is on `github.io` the real theme
> plays: this was tested from a github.io page.

## 2. Put it on GitHub Pages

GitHub Pages on a free account needs a **public** repository. The page has
`noindex, nofollow`, so search engines are asked not to list it, and nobody finds it
without the link. Even so, anyone with the link (or who finds the repo) can see
everything in it, so only publish what you are happy for that to mean.

### Option A: with the GitHub CLI (`gh`)

```powershell
cd "C:\Users\usuario\Documents\Roberto\Multiverse of You\site"
```

```powershell
git init; git add .; git commit -m "Chapter 27"; git branch -M main
```

```powershell
gh repo create chapter-27 --public --source . --push
```

```powershell
gh api -X POST "repos/{owner}/chapter-27/pages" -f "source[branch]=main" -f "source[path]=/"
```

After a minute or two the site is live at
`https://<your-github-username>.github.io/chapter-27/`.

### Option B: in the browser

1. On github.com: **New repository** → name it (e.g. `chapter-27`) → Public → Create.
2. **Add file → Upload files** → drag in *everything inside* the `site` folder
   (including the `css`, `js` and `assets` folders and the `.nojekyll` file) → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. Wait a minute, refresh the Pages settings page, and the link appears at the top.

### Updating later

Edit, then from the `site` folder:

```powershell
git add .; git commit -m "Update"; git push
```

GitHub Pages refreshes within a minute or so (hard-refresh the phone if it looks stale).

## 3. Check it on her phone before the day

Open the link on an iPhone in Safari and go through it once:

- Tap **Tear to begin** with the soundtrack switch on.
- On iPhone, Safari does not let a page start a YouTube video by itself. A
  "Projection booth" screen appears with the player: tap ▶ on the video once and the
  show starts with the theme. "Continue without music" skips it.
- YouTube may show a short ad before the song. That's YouTube, not the site.
- After the opening, the player folds into a small **♪ Soundtrack** button
  (bottom-left) that opens it again. When the song ends, a gentle built-in score
  takes over, and the theme comes back for the end credits.
- The ♪ button at the top right turns all music on or off; the menu (ring with the %)
  has scene selection, sound-effect and calm-motion switches, and "start over".
- Progress is saved on the phone (localStorage). The menu's *Start over* clears it.

Turn the phone's silent switch off, or the music will be quiet.

## 4. Change the words

Everything she reads is in **`js/content.js`**. The settings at the top:

| Setting | What it does |
|---|---|
| `herName` | Her name (opening credits, ticket, dossier, end credits). |
| `nickname` | What you call her. The letter greeting and the finale use it. |
| `fromName` | How the letter is signed. |
| `youtubeId` | The YouTube video that plays as the theme (`""` turns it off). |
| `youtubeStart` | Start the song this many seconds in. |
| `youtubeTitle` | The title shown on the small player. |
| `soundtrackFile` | Instead of YouTube: an mp3 **you own the rights to**, e.g. `assets/audio/song.mp3`. |
| `includeShirtTeaser` | The post-credit "Girlfriend / Fiancée / Wife" T-shirt joke. It reads as a hint; `false` removes it. |

Keep the quotes and commas as they are when editing. If the page goes blank after an
edit, a quote or comma is usually missing; the browser console (F12) points to the line.

## 5. Add or change photos

1. Put the photo in `../originals/` with the number it is mapped to (see the list at
   the top of `../tools/build_photos.py`), e.g. `21.jpg`. `.jpg`, `.jpeg`, `.png` and
   `.webp` all work.
2. From the project folder (one level above `site`), run:

```powershell
python tools/build_photos.py
```

That writes small and large `.webp` copies with location data and other metadata
removed, and updates `assets/photos/manifest.js`. Any spot whose photo is missing is
hidden automatically, so the site works with whatever photos exist.

Photos 21–34 are: 21 hair rollers · 22 drinks with the backwards cap ·
23 with the little one (both pointing) · 24 the doll box · 25 matching ski sweaters ·
26 the chapel · 27 with her sister and a brother · 28 the conference (the top is cut
to drop a logo) · 29 with her mom · 30 the glowing face mask · 31 the procession ·
32 with her two nephews · 33 lifting her baby nephew · 34 the tray of cookies.

Each photo's face position, alt text and hidden speech-bubble notes are in the
`photos` section of `content.js` (`fx` / `fy` are the face position from 0 to 1).

## 6. Accessibility and phones

- Works on phones first; tested at 375 px wide and at desktop size.
- All controls are real buttons with labels and keyboard support (Enter / Space, Esc closes).
- "Reduce motion" on the phone (or the menu's calm switch) removes the big animations.
- Nothing plays until the first tap. Sound can be switched off at any time.
