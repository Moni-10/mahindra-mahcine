# Mohindra Machine website (Next.js)

| Command | What it does |
| --- | --- |
| `npm install` | First time only. Also copy `server/mail-config.example.php` to `server/mail-config.php` and fill it in |
| `npm run dev` | Edit pages with live reload at http://localhost:3000 (no blog or mail here, they are PHP) |
| `npm run build` | Builds the site into `/out`. Stops with an error if a sitemap page is missing |
| `npm run check` | Lists every SEO difference from the indexed site |
| `npm run preview` | Shows `/out` with the blog at http://127.0.0.1:3001 (needs PHP / XAMPP) |

## Where things are

- `app/<page>/page.jsx`: the text and SEO tags of each page. **The folder name is the page address. Do not rename it.**
- `components/`: header, footer and script loader. `data/`: machine list and company details.
- `public/`: images, CSS, JS, `sitemap.xml`, `robots.txt`. After changing CSS or JS, change `ASSET_VERSION` in `data/site.js`.
- `server/`: blog and enquiry mail (PHP) and `.htaccess`. The build copies them into `/out`.
  The blog has its own header and footer in `server/includes/`: repeat menu and footer changes there.

## Enquiry log (sendmail-log.txt)

Every enquiry is written to `sendmail-log.txt`, also when the email could not be delivered.

- Live: `public_html/sendmail-log.txt`, created by the first enquiry. `.htaccess` blocks it in the browser (403).
  A backup copy is in the folder `mmw-private`, next to `public_html`.
- Local (`npm run preview`): `mmw-private/sendmail-log.txt` in this project.

It holds customers' names and phone numbers: always upload `.htaccess` too, and never upload a
`sendmail-log.txt` from the computer, it would overwrite the live one.

## Going live

1. `npm run build`, then `npm run check`.
2. Take a backup of `public_html` on Hostinger.
3. Upload everything inside `/out`, including the hidden `.htaccess`, to `public_html`.

If a page address ever has to change, add a 301 redirect in `server/.htaccess` and update `public/sitemap.xml`.
After an intended text or SEO change, save the new state: `node scripts/check-seo.mjs --save out`.
