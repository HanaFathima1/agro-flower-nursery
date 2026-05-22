# Put പാനേരി on GitHub + Netlify auto-deploy

**I cannot log into your GitHub account for you** (that needs your password on your computer only). Follow these steps once — about 10 minutes.

---

## Part 1 — Create GitHub repository (in browser)

1. Go to **[https://github.com/new](https://github.com/new)** while logged into your GitHub account.
2. **Repository name:** `paneri-mannuthi` (or any name you like)
3. Choose **Private** (recommended — keeps code hidden; the website URL is still separate).
4. Do **not** add README, .gitignore, or license (we already have them).
5. Click **Create repository**.
6. Copy the repo URL GitHub shows, e.g.  
   `https://github.com/YOUR_USERNAME/paneri-mannuthi.git`

---

## Part 2 — Upload code from your Mac (Terminal)

Replace `YOUR_USERNAME` and repo name with yours:

```bash
cd /Users/hanafatima/Desktop/panerimannothi

git init
git add .
git commit -m "Paneri Mannuthi Agro nursery shop manager"

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/paneri-mannuthi.git
git push -u origin main
```

GitHub will ask you to sign in (browser or token). Use your normal GitHub login.

> **`.env` is NOT uploaded** — password stays only on your Mac and Netlify.

---

## Part 3 — Connect Netlify to GitHub

1. **[Netlify](https://app.netlify.com)** → your site **paneri-munnuthi**
2. **Site configuration** → **Build & deploy** → **Link repository** (or **Import from Git**)
3. Choose **GitHub** → authorize → select your repo `paneri-mannuthi`
4. Build settings (should auto-fill from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. **Environment variables** → **Add**:
   - Key: `VITE_SITE_PASSWORD`
   - Value: *(same password as in your `.env` file)*
   - Scopes: all deploy contexts
6. **Deploy site**

Every time you `git push`, Netlify rebuilds automatically. No more dragging `dist` folder.

---

## Part 4 — Password on Netlify (required for GitHub deploys)

When Netlify runs `npm run build` in the cloud, it does **not** have your `.env` file.

You **must** set in Netlify:

| Variable | Value |
|----------|--------|
| `VITE_SITE_PASSWORD` | Your shop password |

**Site configuration → Environment variables → Add variable → Save → Trigger deploy**

---

## Updating the site later

```bash
cd /Users/hanafatima/Desktop/panerimannothi
# make code changes...
git add .
git commit -m "Describe your change"
git push
```

Netlify deploys in ~1–2 minutes.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Login screen missing | Set `VITE_SITE_PASSWORD` in Netlify env vars AND redeploy |
| Build fails on Netlify | Check Deploy log; run `npm run build` locally first |
| Wrong password | Update Netlify env var → **Trigger deploy** (must rebuild) |
