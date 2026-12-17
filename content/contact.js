// Every text is in Danish (da) and English (en), side by side. Edit both.
// Texts support **bold**, *italic*, [link](https://…) and [internal link](#water).
// Names and phone numbers do NOT go here. They live in private/contact.json and are locked with: node lock-contact.mjs

export const contact = {
  id: "contact",
  title: { da: "Kontakt", en: "Contact" },
  hint: { da: "Skriv til os på Airbnb", en: "Message us on Airbnb" },
  text: {
    da: "Forhåbentlig kan I klare jer selv, men hvis I får brug for noget eller har spørgsmål, er I altid velkomne til at skrive til os på Airbnb.",
    en: "Hopefully you will manage just fine, but if you need anything or have any questions, you are always welcome to message us on Airbnb."
  },
  button: { da: "Skriv på Airbnb", en: "Message us on Airbnb" },
  url: "https://www.airbnb.com/guest/messages",
  feedback: {
    da: "Vi opdaterer løbende siden for at gøre opholdet så nemt og behageligt som muligt. Hvis I oplever, at noget mangler eller ikke stemmer, sætter vi stor pris på jeres feedback.",
    en: "We keep updating this site to make your stay as easy and comfortable as possible. If something is missing or not quite right, we would really appreciate your feedback."
  },
  goodbye: { da: "Nyd opholdet i sommerhuset 💫", en: "Enjoy your stay at the summer house 💫" },
  image: "images/cover-sky.jpg"
};

// Only used when phoneNumbers is true in content/site.js
export const lock = {
  title: { da: "Telefonnumre til vores gæster", en: "Phone numbers for our guests" },
  text: {
    da: "Numrene vises, når I har åbnet det link, vi sendte jer. I kan også skrive gæstekoden her.",
    en: "The numbers appear once you have opened the link we sent you. You can also type your guest code here."
  },
  label: { da: "Gæstekode", en: "Guest code" },
  button: { da: "Vis telefonnumre", en: "Show phone numbers" },
  wrong: { da: "Koden passer ikke. Tjek den i beskeden fra os, og prøv igen.", en: "That code does not match. Check it in our message and try again." },
  other: { da: "Har I ikke koden, så skriv til os i Airbnb-appen.", en: "If you do not have the code, message us in the Airbnb app." }
};
