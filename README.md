# StepinDigitech

Marketing website for StepinDigitech — a studio covering software development, website development, app development and AI automation.

Plain HTML, CSS and JavaScript. No build step, no package manager, no dependencies — the files in this repository are the site.

## Pages

| File | Page | What is on it |
| --- | --- | --- |
| `index.html` | Home | Hero, tech strip, the four services, why-us panel, stats, four-step process, call to action |
| `services.html` | Services | One section per capability — `#software`, `#web`, `#apps`, `#ai` — each with deliverables and tech tags, plus three engagement models |
| `work.html` | Work | Two case studies (Motor Flow, GnC Signal), a results strip and a look behind the projects |
| `about.html` | About | Story, values and stats |
| `contact.html` | Contact | Contact details, enquiry form with a consent checkbox and a FAQ |
| `privacy.html` | Privacy notice | What personal data the enquiry form collects, why, who processes it, how long it is kept, and the rights of the person under the DPDP Act, 2023 |
| `terms.html` | Terms and conditions | Rules for using the website and for our services: enquiries, fees, payments, scope changes, delivery, ownership, confidentiality, liability, termination, governing law and contact |

Shared files:

- `css/styles.css` — all styling, including the royal blue palette (`#4169e1`) defined as CSS custom properties at the top, and the responsive breakpoints at the bottom.
- `js/main.js` — mobile menu toggle, footer year, scroll-reveal animations, the contact form handler and the chat helper.
- `.github/workflows/deploy.yml` — deploys the site to GitHub Pages on every push to `main`.

The header and footer markup is repeated in each page rather than included, so editing navigation or footer details means editing all seven files.

## Preview locally

Any static file server works. From the repository root:

```bash
py -3 -m http.server 5500 --bind 127.0.0.1    # Windows
python3 -m http.server 5500 --bind 127.0.0.1  # macOS / Linux
```

Then open <http://127.0.0.1:5500/index.html>. Stop the server with `Ctrl+C`.

Opening `index.html` straight in the browser also works, because every link and asset path is relative. The contact form needs a web server, as the browser blocks a form post from a `file://` page.

## Deployment

The workflow in `.github/workflows/deploy.yml` publishes the site to GitHub Pages on each push to `main`, and can also be run by hand from the **Actions** tab (**Deploy to GitHub Pages → Run workflow**).

One-time setup: open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. The workflow's token cannot create the Pages site itself, so the first run fails at "Configure Pages" until this switch is set; after that, every push to `main` deploys.

The site is served from a sub-path (`https://<user>.github.io/StepinDigitech/`), so keep internal links relative (`services.html`, not `/services.html`) or they will break once deployed.

## Contact form and privacy

- The form posts to Web3Forms, which emails each enquiry to `info@stepindigitech.com` without opening a mail app. The access key is in the hidden `access_key` field on `contact.html` and is public by design. To change it, create a new key at <https://web3forms.com> for `info@stepindigitech.com` and replace the value.
- Every visitor must tick the consent checkbox before the form sends. The checkbox links to `privacy.html`, which carries the notice required by the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 (notice, purpose, processor, retention, rights, withdrawal, grievance officer).
- If the form adds new fields, or a new service starts to handle the data, update `privacy.html` and its "Last updated" date.
- The footer on every page links the privacy notice and the terms and conditions. The consent checkbox on `contact.html` also links `terms.html`. Check the commercial terms in `terms.html` (advance, 7-day invoice and review periods, 14-day cancellation notice, refunds, liability cap) against how the business really works, and update the "Last updated" date when it changes.
- The site sets no cookies and loads no analytics. Google Fonts is the only third party requested by every page, and it is disclosed in the notice.
- WhatsApp messaging uses Meta's WhatsApp Business Platform (WhatsApp API). Section 8 of `privacy.html` names Meta, links the WhatsApp privacy policy, and gives the STOP and deletion routes that Meta asks for. If the WhatsApp number, provider or message use changes, update that section and the "Last updated" date.

## Chat helper

- `js/main.js` adds a small chat button to every page. It is plain JavaScript with no third party and no network requests.
- Answers are fixed text in the `chatAnswers` list in `js/main.js`, taken from the content of this site. Each answer has `terms` (words that match a visitor question) and `text` (the reply, which may hold links). `{{contact}}` in a reply becomes the contact form link.
- Questions with no match get a reply that links to the contact form. The panel also has a permanent link to the contact form and quick-reply buttons.
- The helper keeps the conversation in memory only. It sets no cookies and saves nothing, so `privacy.html` states this in section 7. If the helper ever starts to send or store data, update `privacy.html` first.
- To change an answer or add one, edit `chatAnswers` in `js/main.js`. To change the quick-reply buttons, edit `chatChipList`.
