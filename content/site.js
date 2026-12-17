// Fælles indstillinger og tekster / shared settings and texts
export const site = {
  name: "SommerRo",

  // Nyt sprog: tilføj det her, og skriv fx  de: "…"  ved teksterne.
  languages: [
    { code: "da", name: "Dansk" },
    { code: "en", name: "English" }
  ],

  // Sidens adresse, når den er online, fx "https://sommerro.dk"
  address: "https://jensamoller.github.io/sommerro",

  // false: Google viser ikke siden. true: Google må vise forsiden, huset og området.
  // Guiden og kontaktsiden er altid skjult for Google.
  searchable: false,

  // false: gæster skriver til jer på Airbnb. true: kontaktsiden viser også telefonnumre, låst med gæstekoden.
  phoneNumbers: false
};

// Siderne i menuen. guest: true betyder, at siden er til gæster og holdes ude af Google.
export const pages = [
  { key: "home", slug: { da: "", en: "" }, title: { da: "Forside", en: "Home" } },
  { key: "house", slug: { da: "huset", en: "the-house" }, title: { da: "Huset", en: "The house" }, menu: true },
  { key: "area", slug: { da: "omraadet", en: "the-area" }, title: { da: "Området", en: "The area" }, menu: true },
  { key: "guide", slug: { da: "guide", en: "guide" }, title: { da: "Guide", en: "Guide" }, menu: true, guest: true },
  { key: "contact", slug: { da: "kontakt", en: "contact" }, title: { da: "Kontakt", en: "Contact" }, menu: true, guest: true }
];

export const ui = {
  description: {
    da: "Velkommen til vores sommerhus i skoven: huset, området og alt det praktiske.",
    en: "Welcome to our summer house in the forest: the house, the area and everything practical."
  },
  menu: { da: "Menu", en: "Menu" },
  language: { da: "Sprog", en: "Language" },
  skip: { da: "Gå til indholdet", en: "Skip to content" },
  call: { da: "Ring", en: "Call" },
  text: { da: "SMS", en: "Text" },
  more: { da: "Mere i guiden", en: "More in the guide" },
  all: { da: "Hele guiden", en: "The whole guide" },
  photoNext: { da: "Næste billede", en: "Next photo" },
  photoPrev: { da: "Forrige billede", en: "Previous photo" },
  photoClose: { da: "Luk", en: "Close" },
  photoOpen: { da: "Vis stort", en: "View larger" }
};
