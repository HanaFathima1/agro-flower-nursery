# Upload പാനേരി website online (with offline support)

Your shop data is saved in the browser. After you **open the website once while online**, it works **offline** too (add to home screen on phone, or bookmark on computer).

---

## Step 1 — Build the website (one time, on your computer)

Open Terminal in this folder and run:

```bash
npm install
npm run build
```

This creates a **`dist`** folder — that is the finished website ready to upload.

---

## Step 2 — Upload to get a free URL (recommended: Netlify)

### Option A — Netlify (easiest, no coding)

1. Go to **[https://app.netlify.com](https://app.netlify.com)** and sign up free (email or Google).
2. Click **“Add new site”** → **“Deploy manually”**.
3. **Drag and drop** the entire **`dist`** folder onto the page.
4. Netlify gives you a link like:  
   **`https://random-name-123.netlify.app`**
5. Change to a nicer name:
   - **Site configuration** → **Domain management** → **Options** → **Change project name**
   - Example names (if available):
     - `paneri-mannuthi`
     - `mannuthi-agro-nursery`
     - `paaneri-nursery`  
   - Your link becomes: **`https://paneri-mannuthi.netlify.app`**

Share that link with the shop owner. Bookmark it on phone and computer.

### Option B — Vercel

1. Go to **[https://vercel.com](https://vercel.com)** → sign up free.
2. Install Vercel CLI (once): `npm i -g vercel`
3. In this project folder:
   ```bash
   npm run build
   npx vercel --prod
   ```
4. Follow prompts. You get a URL like **`https://panerimannothi.vercel.app`**.

### Option C — Cloudflare Pages

1. **[https://pages.cloudflare.com](https://pages.cloudflare.com)** → Create project → Upload **`dist`**.
2. URL like **`https://paneri-mannuthi.pages.dev`**.

---

## Step 3 — Use offline (for the owner)

**On Android phone (Chrome):**

1. Open your website link **once with internet**.
2. Menu (⋮) → **“Install app”** or **“Add to Home screen”**.
3. Open from the home screen icon — works **without internet** for daily use.

**On iPhone (Safari):**

1. Open the link once online.
2. Share → **“Add to Home Screen”**.

**On computer:**

1. Open the link once online.
2. Bookmark it. After first load, it often works offline too (cached).

> **Important:** Shop data stays on **that device/browser**. Phone and laptop do not share data unless you use the same browser sync (not automatic). For one shop computer + one phone, install on both separately.

---

## Step 4 — Custom domain (optional, “professional” URL)

If you buy a domain (e.g. `panerinursery.com`, `mannuthiagro.in` from GoDaddy, Namecheap, or Google Domains ~₹500–800/year):

1. In **Netlify** → **Domain management** → **Add custom domain**.
2. Follow Netlify’s DNS instructions at your domain provider.
3. Your site becomes **`https://panerinursery.com`** (example).

---

## Updating the website later

After you change code:

```bash
npm run build
```

Upload the new **`dist`** folder again (Netlify: drag & drop, or connect GitHub for auto-updates).

---

## Suggested URL names to try on Netlify

| Name | Example URL |
|------|-------------|
| `paneri-mannuthi` | https://paneri-mannuthi.netlify.app |
| `mannuthi-agro-nursery` | https://mannuthi-agro-nursery.netlify.app |
| `paaneri-nursery` | https://paaneri-nursery.netlify.app |

Pick whichever is still available when you rename the site.

---

## Password protect the site (only owner can open)

Your live site can show a **login screen** so strangers cannot open the manager.

### Step A — Choose a password

Pick something only the shop owner knows, e.g. `Mannuthi2026` or `Paaneri@6368` (use your own — not these examples).

### Step B — Build with the password (required for drag-and-drop upload)

**Common mistake:** editing `.env.example` only — the build ignores that file.

1. Create **`.env`** (copy from example):

   ```bash
   cp .env.example .env
   ```

2. Open **`.env`** and set:

   ```
   VITE_SITE_PASSWORD=YourSecretPasswordHere
   ```

2. Build and upload again:

   ```bash
   npm run build
   ```

3. In **Netlify** → your site → **Deploys** → drag the new **`dist`** folder (same as before).

4. Open **https://paneri-munnuthi.netlify.app** — you should see a password screen.

5. Share the **password only** with the owner (not the `.env` file).

**Remember on this device** — owner ticks this on phone/PC so they do not type the password every day.

**Lock site** — button at bottom of sidebar logs out and asks for password again.

### If you connect Netlify to GitHub (auto deploy)

1. Netlify → **Site configuration** → **Environment variables**
2. Add: `VITE_SITE_PASSWORD` = your password
3. **Deploys** → **Trigger deploy** → **Deploy site**

### Netlify paid option (optional)

Netlify Pro has server-side **Password protection** (hides the whole site before any page loads). The app login above is **free** and enough for a private shop tool.

> **Note:** This stops normal visitors. It is not bank-level security. Do not use an extremely obvious password like `1234`.

---

## Do I upload `.env` to Netlify?

**No.** Never upload `.env`.

| File | Upload to Netlify? |
|------|-------------------|
| **`dist` folder only** | ✅ Yes (drag the whole `dist` folder) |
| **`.env`** | ❌ No — stays on your Mac only |
| **source code** | ❌ No (unless using GitHub auto-build) |

When you run `npm run build`, the password from `.env` is **baked into** the JavaScript inside `dist`. That is why only `dist` is uploaded.

---

## Login screen still missing after upload?

### 1. Confirm the new build has a password

After `npm run build`, you must see:

```
✓ Site password configured for build
✓ Password is IN this dist build
✓ Login screen is IN this dist build
```

### 2. Confirm Netlify got the new files

Open in your browser:

**https://paneri-munnuthi.netlify.app/build-info.txt**

It should say `Password login: YES (enabled)` and a **recent** `Built:` time.  
If the file is missing or says `NO`, you uploaded the wrong folder or an old `dist`.

### 3. Clear old cached website (very common)

The app saves an **offline copy** in your browser. It may still show the **old version without login**.

**On phone (Chrome):**  
Settings → Site settings → paneri-munnuthi.netlify.app → **Clear & reset** → Clear data

**On computer (Chrome):**  
1. Open the site  
2. Press **F12** → **Application** tab → **Service Workers** → **Unregister**  
3. **Storage** → **Clear site data**  
4. Or open an **Incognito** window and try the link again

### 4. Upload the correct folder

Drag the **`dist`** folder from:

`/Users/hanafatima/Desktop/panerimannothi/dist`

Not the whole project folder, and not `.env`.
