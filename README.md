# Trip Guide — developer website

Static site for the Google Play listing and AdMob `app-ads.txt`.

Files:

- `app-ads.txt` — must be reachable at the **root** of the domain, e.g. `https://onurciner.github.io/app-ads.txt`
- `index.html` — landing page
- `privacy/index.html` — Turkish/English privacy policy
- `.nojekyll` — tells GitHub Pages to serve files as-is

The AdMob line uses publisher ID `pub-5561712403560208` (the account that owns
the app in AdMob).

## Option A — GitHub Pages (free, no CLI)

1. Create a **public** repository named exactly `onurciner.github.io`.
2. Copy the **contents** of this folder to the repository root (not into a subfolder).
3. Repository → Settings → Pages → Source: `Deploy from a branch` → Branch: `main`, folder: `/ (root)` → Save.
4. Wait 1–2 minutes, then open:
   - `https://onurciner.github.io/app-ads.txt`
   - `https://onurciner.github.io/privacy/`
5. In Play Console, set the developer website to `https://onurciner.github.io` and the privacy policy to `https://onurciner.github.io/privacy/`.

## Option B — Firebase Hosting (Google's documented option)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Public directory: website
# Single-page app: No
# Do not overwrite website/index.html
firebase deploy --only hosting
```

Then use `https://<PROJECT_ID>.web.app` as the developer website and
`https://<PROJECT_ID>.web.app/privacy/` as the privacy policy URL.

## Verify before touching AdMob

```bash
curl -i https://YOUR-DOMAIN/app-ads.txt
```

Expect `HTTP/2 200`, `content-type: text/plain`, no `location:` header, and the
`google.com, pub-...` line in the body. Also check the `http://` variant.
