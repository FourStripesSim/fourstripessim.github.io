# Four Stripes website

Plain HTML. No build step, no tracking, no cookies. Fonts are served from the site itself.

## Put it live on GitHub Pages (free)

1. **Make the organisation.** On GitHub, click your picture, then **Your organizations › New organization**, and pick the **Free** plan. Name it `FourStripesSim` (done).
2. **Make the repository.** In the new organisation, create a **public** repository named exactly `fourstripessim.github.io` (all lower case).
3. **Upload the files.** In the repository, click **Add file › Upload files**. Drag in everything *inside* this folder (not the folder itself), including the `assets` folder and the hidden `.nojekyll` file, then click **Commit changes**.
   On Windows, `.nojekyll` is hidden by default. In File Explorer, tick **View › Show › Hidden items** first.
4. **Turn on Pages.** Go to **Settings › Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two the site is at **https://fourstripessim.github.io**.

## The only file you need to edit: `assets/config.js`

Open it on GitHub, press the pencil icon, fill in what you have and commit:

- `discord`: your Discord invite link. Every "Join the beta" button goes there, and so does the app's **Ask on Discord** button (through `discord.html`), so a new invite never needs a new app release. Until it's set, they go to the support page.
- `email`: your support email. Shown on the support, privacy and refund pages once it's set.
- `buy` and `price`: your shop link (the SimMarket product page) and the price, e.g. `'£15'`. Fill them in the day early access goes on sale: every "Join the beta" button becomes "Buy early access, £15", and the beta section and FAQ switch to early access. Leave them empty until then.
- `video`: the YouTube ID of your clip. Adds a "Watch a check" section to the home page.

## If the address is different

The pages say `https://fourstripessim.github.io` in a few places that help search engines and link previews: the `canonical` and `og:` lines at the top of each `.html` file, `robots.txt` and `sitemap.xml`. If your address is different, ask Claude to switch them (or find and replace `https://fourstripessim.github.io` with your address).

## Later: your own .com

1. Buy the domain (Cloudflare or Porkbun, about £9 a year).
2. In the repository, **Settings › Pages › Custom domain**: enter it and save. GitHub shows the DNS records to add at your registrar.
3. Tick **Enforce HTTPS** once it's offered.
4. Switch the `https://fourstripessim.github.io` addresses to the new domain, as above.

## What's in here

- `index.html`: the home page
- `support.html`, `privacy.html`, `terms.html`, `refunds.html`: the pages Paddle and the stores ask for
- `changes.html`: what's new in each version. Don't edit its list by hand: add the version to the app's `src/core/changes.js`, then run `node scripts/changes-page.js "C:\path\to\this\folder"` in the app's folder. It rewrites the list between the `changes:start` and `changes:end` markers, and nothing else.
- `discord.html`: sends the app's **Ask on Discord** button on to the invite in `config.js`. It's kept out of search results.
- `404.html`: shown for any address that doesn't exist
- `assets/site.css`, `assets/site.js`, `assets/config.js`: the styles, the links, your settings
- `assets/img/`: the photos, two screenshots from the app and `og.png`, the picture shown when someone shares the link
- `assets/img/screens/`: the gallery on the home page, the seven store screenshots in three sizes (`-400` for the thumbnails, `-960` and `-1600` for the big one). To swap one, keep its name and make all three sizes.
- `assets/fonts/`: Fira Sans (SIL Open Font Licence) and TeX Gyre Cursor (GUST Font Licence), with their licences
