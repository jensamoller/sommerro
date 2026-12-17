// Hver tekst står på dansk (da) og engelsk (en) ved siden af hinanden. Ret begge.
// **fed**, *kursiv*, [link](https://…) og [internt link](#vand) virker i teksterne.

export const hero = {
  title: { da: "Velkommen til vores skønne sommerhus", en: "Welcome to our lovely summer house" },
  text: [
    {
      da: "Vi håber, at I vil nyde nogle dejlige dage i sommerhuset og finder det lige så skønt og afslappende, som vi gør.",
      en: "We hope you will enjoy some wonderful days here and find the house just as lovely and relaxing as we do."
    },
    {
      da: "For at gøre det hele lidt nemmere har vi samlet praktisk information og lidt tips til aktiviteter og lokalområdet her på siden.",
      en: "To make everything a little easier, we have gathered practical information and a few tips for things to do in the area."
    }
  ],
  image: "images/terrace.jpg",
  alt: {
    da: "Den overdækkede terrasse med sorte brædder, et rundt hvidt bord og en lyserød blomst i en vase",
    en: "The covered terrace with black boards, a round white table and a pink flower in a vase"
  }
};

export const doors = {
  title: { da: "Kig indenfor", en: "Take a look inside" },
  list: [
    { page: "house", photo: "stue1", text: { da: "Se stuen, værelserne, terrassen og haven", en: "See the living room, bedrooms, terrace and garden" } },
    { page: "area", photo: "natur3", text: { da: "Strande, skov, caféer og de nærmeste butikker", en: "Beaches, forest, cafés and the nearest shops" } },
    { page: "guide", photo: "terrasse2", text: { da: "Sådan virker det hele, når I er her", en: "How everything works while you are here" } }
  ]
};

export const about = {
  title: { da: "Om os", en: "About us" },
  text: [
    {
      da: "Vi er en familie på 4 med to voksne, Jens og Christina, og to børn, Leo og Johan.",
      en: "We are a family of four: two adults, Jens and Christina, and two children, Leo and Johan."
    },
    {
      da: "Vi bor selv i Gentofte, ca. en times kørsel fra sommerhuset, og forsøger at komme herop så ofte, vi kan.",
      en: "We live in Gentofte, about an hour’s drive from the summer house, and try to come up here as often as we can."
    }
  ],
  image: "images/family.jpg",
  alt: { da: "Familien på fire i solskin", en: "The family of four in the sunshine" }
};
