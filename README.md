# StepinDigitech

Marketing website for StepinDigitech — a studio covering software development, website development, app development and AI automation.

Plain HTML, CSS and JavaScript. No build step, no package manager, no dependencies — the files in this repository are the site.

## Pages

| File | Page | What is on it |
| --- | --- | --- |
| `index.html` | Home | Hero, tech strip, the four services, why-us panel, stats, four-step process, featured work, testimonial, call to action |
| `services.html` | Services | One section per capability — `#software`, `#web`, `#apps`, `#ai` — each with deliverables and tech tags, plus three engagement models |
| `work.html` | Work | Six case studies with results, a results strip and a look behind the projects |
| `about.html` | About | Story, values, team, timeline and stats |
| `contact.html` | Contact | Contact details, enquiry form and a FAQ |

Shared files:

- `css/styles.css` — all styling, including the royal blue palette (`#4169e1`) defined as CSS custom properties at the top, and the responsive breakpoints at the bottom.
- `js/main.js` — mobile menu toggle, footer year, scroll-reveal animations and the contact form handler.
- `.github/workflows/deploy.yml` — deploys the site to GitHub Pages on every push to `main`.

The header and footer markup is repeated in each page rather than included, so editing navigation or footer details means editing all five files.

## Preview locally

Any static file server works. From the repository root:

```bash
py -3 -m http.server 5500 --bind 127.0.0.1    # Windows
python3 -m http.server 5500 --bind 127.0.0.1  # macOS / Linux
```

Then open <http://127.0.0.1:5500/index.html>. Stop the server with `Ctrl+C`.

Opening `index.html` straight in the browser also works, because every link and asset path is relative.

## Deployment

The workflow in `.github/workflows/deploy.yml` publishes the site to GitHub Pages on each push to `main`, and can also be run by hand from the **Actions** tab (**Deploy to GitHub Pages → Run workflow**).

One-time setup: open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. The workflow's token cannot create the Pages site itself, so the first run fails at "Configure Pages" until this switch is set; after that, every push to `main` deploys.

The site is served from a sub-path (`https://<user>.github.io/StepinDigitech/`), so keep internal links relative (`services.html`, not `/services.html`) or they will break once deployed.

## Before going live

- Contact details in the footer of all five pages and on `contact.html` are placeholders — replace the email, phone and address.
- The six case studies on `work.html` (and the three featured ones on `index.html`) use sample names and metrics.
- The contact form posts to Web3Forms, which emails each enquiry to `info@stepindigitech.com` without opening a mail app. It needs one access key: create it at <https://web3forms.com> with `info@stepindigitech.com`, then replace `YOUR_WEB3FORMS_ACCESS_KEY` in the hidden `access_key` field on `contact.html`. The key is public by design.
