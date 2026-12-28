# Setup guide: VS Code, GitHub, Firebase, Netlify

## 1. Open the site in VS Code
1. Install VS Code (code.visualstudio.com) and Git (git-scm.com).
2. Unzip `meishavernell-site.zip` somewhere permanent, e.g. `Documents/meishavernell-site`.
3. VS Code > File > Open Folder > choose that folder.
4. Install the extension "Live Server" (Extensions icon, search it). Right-click `index.html` > Open with Live Server to preview at http://127.0.0.1:5500. (Opening the file by double-click also works but Firebase sign-in only works on a real address.)

## 2. Put it on GitHub (personal site = free GitHub Pages)
1. Create a GitHub account (or use yours) and click New repository. Name it `meishavernell-site`, Public, no README.
2. In VS Code: Terminal > New Terminal, then:
   ```
   git init
   git add .
   git commit -m "Meisha Vernell site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/meishavernell-site.git
   git push -u origin main
   ```
   (GitHub asks you to sign in the first time.)
3. On GitHub: Settings > Pages > Source "Deploy from a branch" > `main` / root > Save.
4. Same page > Custom domain: `meishavernell.com` (the `CNAME` file in the site already says this). Tick Enforce HTTPS.
5. At your domain registrar set DNS: four A records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME for `www` to `YOUR-USERNAME.github.io`.
6. Every change after that: save in VS Code, then `git add . && git commit -m "update" && git push`. The site updates in a minute or two.

## 3. Firebase (do this once)
1. Firebase Console > your project > Firestore Database > Rules. Delete what is there, paste the full contents of `firestore.rules`, click Publish.
2. Storage > Rules: paste `storage.rules`, Publish.
3. Authentication > Settings > Authorized domains > Add `meishavernell.com`, `www.meishavernell.com`, and your Netlify address if you use it (e.g. `falkryn-apps.netlify.app`).
4. Authentication > Sign-in method: Email/Password must be enabled, and your admin account falkryneyas@gmail.com must exist under Users.

## 4. Netlify (for FALKRYN / app pages until you have a company GitHub)
Netlify can host a private repo from your personal GitHub, or skip GitHub entirely:
- Drag-and-drop (no GitHub needed): app.netlify.com > Add new site > Deploy manually > drag the project folder in. Repeat for each app's landing page. Each gets a `something.netlify.app` address you can attach to a Studio tile (dashboard > Apps & Games > link).
- From GitHub: make a PRIVATE repo for the app (e.g. `onbase-landing`), then Netlify > Add new site > Import from Git > GitHub > pick it. Build command empty, publish directory `.`. Every `git push` redeploys.
- Later, when the FALKRYN Eyas LLC GitHub organization exists: GitHub > repo > Settings > Transfer ownership, then in Netlify re-link the repo. Nothing on the live site changes.
- Custom domain: Netlify > Domain management > Add domain (for example onbase.meishavernell.com or a falkryn domain). Add the CNAME record Netlify shows you at your registrar.
- Do not paste secret keys (Brevo, API secrets) into the HTML of a public repo. Firebase web config values are fine to be public; the rules protect the data.

## 5. Tagging photos and videos in Cloudinary
Cloudinary > Media Library > select the file > Tags > add the tag:
- `mv-app-onbase`, `mv-app-praxis`, `mv-app-marc`, `mv-app-digital-resume`, `mv-app-nexora` for a project's sheet
- `mv-ch-1`, `mv-ch-2`, `mv-ch-3`, `mv-gallery` for the home page chapters
The tag `mv-app-<slug>` uses the project's slug (lowercase, dashes). The five built-in pictures already ship in the `posters` folder, so tagging is only for extra photos/videos. Also in Settings > Security, "Resource list" must be unrestricted so the site can read tag lists.
Easier: use the admin dashboard upload forms, which add the tag for you.
