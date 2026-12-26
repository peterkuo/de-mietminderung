# Rent Defect Notice (Germany) · Mängelanzeige & Mietminderung

**Live site:** [https://peterkuo.github.io/de-mietminderung/](https://peterkuo.github.io/de-mietminderung/)

**Directory:** [TaiOne Web Apps](https://peterkuo.github.io/webApps/)

A Germany-specific (`DE`), 100% offline-capable rent reduction reference tool and formal **BGB § 536c Mängelanzeige** notice generator in **DIN 5008** format.

## Features (v001 · Beta)

- **Court reference ranges (DE):** Typical German local/regional court ranges for common apartment defects (heating failure, insufficient heating, mold & dampness, severe noise, hot water outage, water damage/leak, drafty windows, elevator/intercom outage), calculated on gross rent (*Warmmiete / Bruttomiete* per BGH VIII ZR 225/03).
- **DIN 5008 BGB § 536c notice letter:** Generates a structured German formal notice letter with automatic repair deadline dates, payment-under-reservation clause (*Zahlung unter Vorbehalt gemäß § 814 BGB*), one-click copy, `.txt` download, and A4 print/PDF stylesheet.
- **Bilingual UI (`de` / `en`):** Supports German and English interface while keeping the generated formal letter in standard German for landlords and property managers (*Hausverwaltung*).
- **100% local & offline:** No backend, no account, no tracking of user inputs. Works offline and via standalone `offline.html`.

> **Disclaimer:** For local orientation only — not formal legal advice. Consult a local *Mieterverein* or tenancy lawyer for individual disputes.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/de-mietminderung/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it. Both modes can use their last complete copy offline.

With the page focused, use `Ctrl+S`, `⌘S` or **? → Download offline HTML** to save a fixed offline snapshot.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
