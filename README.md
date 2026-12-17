# SommerRo

Sommerhusets hjemmeside på dansk og engelsk. Den ligger på https://jensamoller.github.io/sommerro/.

Hver gang noget bliver sendt til `main`, bygger GitHub siden og lægger den online (se `.github/workflows/site.yml`). Intet skal installeres ud over [Node](https://nodejs.org), og kun hvis du vil se siden på din egen computer.

| Mappe | Indhold |
| --- | --- |
| `content/` | Al tekst, én fil pr. side, med dansk og engelsk ved siden af hinanden |
| `static/` | Billeder, skrifttyper og manualen til varmepumpen |
| `src/` | Opbygning, design og script |
| `site/` | Den færdige side, bygget af `node build.mjs`. Ret aldrig her, mappen bliver overskrevet. Ikke på GitHub |
| `privat/` | Telefonnumre, gæstekode og gæstelink. Må aldrig lægges online. Ikke på GitHub |
| `originals/` | De originale billeder. Ikke på GitHub |

**Ret en tekst på github.com:** åbn filen i `content/`, klik på blyanten, ret teksten på begge sprog, og vælg "Commit changes". Siden er opdateret efter et par minutter.

**Ret en tekst på computeren:** kør `git pull`, ret i `content/`, og kør `./publish.sh "Hvad er ændret"`.

**Se siden før den kommer online:** kør `node build.mjs` og derefter `python3 -m http.server 4173 --directory site`, og åbn http://localhost:4173.

**Kontakt:** gæster skriver til jer på Airbnb. Telefonnumrene er slået fra og ligger slet ikke på siden. Sæt `phoneNumbers` til `true` i `content/site.js` for at vise dem igen, låst med gæstekoden. Fjern samtidig linjen `content/contact-locked.json` fra `.gitignore`, for GitHub skal bruge den låste fil. De næste to punkter gælder kun, når numrene er slået til.

**Ret et navn eller telefonnummer:** ret `privat/kontakt.json`, og kør `node lock-contact.mjs` og derefter `./publish.sh`.

**Ny gæstekode:** kør `node lock-contact.mjs --new-code` og derefter `./publish.sh`. Gamle gæstelinks viser så ikke længere numrene.

**Ny side:** tilføj den til `pages` i `content/site.js`, og giv den et afsnit i `views` i `src/templates.js`.

**Google:** siden er skjult for Google, indtil `searchable` sættes til `true` i `content/site.js`. Guiden og kontaktsiden forbliver skjult.
