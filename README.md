# SommerRo

Website for our summer house, in Danish and English: https://jensamoller.github.io/sommerro/

Every push to `main` builds the site and puts it online ([workflow](.github/workflows/site.yml)). There are no dependencies. You only need [Node](https://nodejs.org) if you want to build it locally.

| Folder | Contents |
| --- | --- |
| `content/` | All texts, one file per page, Danish and English side by side |
| `static/` | Photos, fonts and the heat pump manual |
| `src/` | Templates, styling and script |
| `site/` | Build output. Do not edit. Not in Git |
| `private/` | Phone numbers, guest code and guest link. Must never go online. Not in Git |
| `originals/` | Original photos. Not in Git |

## Preview locally

```bash
node build.mjs
python3 -m http.server 4173 --directory site
```

Then open http://localhost:4173. The build also fails if a phone number or the guest code from `private/` has ended up in the site. GitHub cannot check that, because it does not have that folder.

## Add a page

Add it to `pages` in `content/site.js` and give it a view in `views` in `src/templates.js`.

## Search engines

The site is hidden from search engines until `searchable` is `true` in `content/site.js`. The guide and contact pages stay hidden.

## Phone numbers

Guests contact us on Airbnb, and the phone numbers are not on the site. To show them again, locked with a guest code:

1. Set `phoneNumbers` to `true` in `content/site.js`.
2. Remove `content/contact-locked.json` from `.gitignore`.
3. Run `node lock-contact.mjs`, then commit and push.

Run `node lock-contact.mjs` again after editing `private/contact.json`. Add `--new-code` to replace the guest code, so old guest links stop working.
