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

Every time you `git push`, Netlify rebuilds automatically. No more dragging `dist` folder.

---

## Part 4 — ⚠️ REQUIRED: Password on Netlify (fix “Build failed”)

If the deploy log shows **`PASSWORD NOT SET`** or **`Build failed`**, this is why:

- GitHub has your **code** but **not** your `.env` file (password must stay private).
- Netlify runs `npm run build` in the cloud and needs the password another way.

### Do this before the next deploy:

**Where to find it (Netlify’s new menu names):**

1. Go to **[https://app.netlify.com](https://app.netlify.com)**
2. Click your site **`paneri-munnuthi`** (not the team name at the top)
3. Left sidebar → **Project configuration** (gear icon — *not* “Deploys” or “Logs”)
4. Click **Environment variables**

**Direct link (try this):**  
[https://app.netlify.com/sites/paneri-munnuthi/configuration/env](https://app.netlify.com/sites/paneri-munnuthi/configuration/env)

If you still don’t see it: you may be on the **Team** page — click **Sites** in the top bar, then open **paneri-munnuthi** again.

**Add the variable:**

1. Click **Add a variable** → **Add a single variable** (or **New variable**)
2. Set:
   - **Key:** `VITE_SITE_PASSWORD`
   - **Value:** your shop password (same as in `.env` on your Mac)
   - **Scopes:** all deploy contexts (Production, Deploy previews, Branch deploys)
3. **Save** / **Create variable**
4. **Deploys** → **Trigger deploy** → **Deploy site**
5. Wait until status is **Published** (green), not **Failed** (red)

| Variable | Value |
|----------|--------|
| `VITE_SITE_PASSWORD` | Your shop password |

Without this step, **every GitHub deploy will fail** and the login screen will never appear.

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
