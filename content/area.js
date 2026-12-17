// Hver tekst står på dansk (da) og engelsk (en) ved siden af hinanden. Ret begge.
// **fed**, *kursiv*, [link](https://…) og [internt link](#vand) virker i teksterne.

export const visit = {
  id: "besoeg",
  title: { da: "Et besøg værd", en: "Worth a visit" },
  hint: { da: "Strande, skov, havne og caféer", en: "Beaches, forest, harbours and cafés" },
  image: "images/cover-visit.jpg",
  alt: { da: "Et hvidt fyrtårn og Dannebrog ved kysten", en: "A white lighthouse and the Danish flag by the coast" },
  photos: [
    { photo: "natur1", wide: true, text: { da: "Vandet bag sivene", en: "The water beyond the reeds" } },
    { photo: "natur2", text: { da: "Stranden med det lille grønne hus", en: "The beach with the little green hut" } },
    { photo: "natur3", text: { da: "En åbning i sivene", en: "An opening in the reeds" } },
    { photo: "natur4", text: { da: "En stabel sten på stranden", en: "A stack of stones on the beach" } }
  ],
  places: [
    { name: { da: "Tinggårdens café og bageri", en: "Tinggården café and bakery" }, url: "https://tinggarden.dk/" },
    {
      name: "Liseleje",
      text: {
        da: "Små hyggelige butikker, kaffebar, restauranter og en fin strand. Parkering ved stranden tæt på hovedgaden.",
        en: "Cosy little shops, a coffee bar, restaurants and a lovely beach. You can park by the beach, close to the main street."
      }
    },
    { name: { da: "Tisvildeleje Hovedgade", en: "Tisvildeleje main street" } },
    {
      name: "Troldeskoven",
      url: "https://www.visitnordsjaelland.dk/nordsjaelland/det-sker/troldeskoven-danmarks-aeldste-fyrreskov-gdk964047",
      text: { da: "I Tisvildeleje.", en: "The “Troll Forest” in Tisvildeleje." }
    },
    { name: { da: "Tisvildeleje strand", en: "Tisvildeleje beach" } },
    {
      name: { da: "Stængehus strand", en: "Stængehus beach" },
      url: "https://maps.app.goo.gl/viDfKrXZK4AuT6L57",
      text: { da: "Man kan køre dertil gennem plantagen.", en: "You can drive there through the plantation." }
    },
    {
      name: { da: "Knud Rasmussens Hus", en: "Knud Rasmussen’s House" },
      url: "https://www.visitnordsjaelland.dk/nordsjaelland/det-sker/knud-rasmussens-hus-polarforsker-og-groenlandsfarer-gdk619756",
      text: {
        da: "I Hundested. Meget smukke omgivelser, som egner sig godt til en picnic.",
        en: "In Hundested. The home of the polar explorer, in very beautiful surroundings that are perfect for a picnic."
      }
    },
    {
      name: { da: "Hundested Havn", en: "Hundested harbour" },
      url: "https://www.visitnordsjaelland.dk/nordsjaelland/det-pulserende-havnemiljoe-paa-hundested-havn",
      text: {
        da: "Meget hyggeligt havnemiljø med værksteder, butikker, restauranter og udstillinger.",
        en: "A very cosy harbour with workshops, shops, restaurants and exhibitions."
      }
    },
    { name: "Rabarbergården", url: "https://www.rabarbergaarden.dk/" },
    { name: "Gilleleje" },
    { name: "Hornbæk" }
  ],
  more: {
    da: "Find mere inspiration hos [VisitNordsjælland](https://www.visitnordsjaelland.dk/nordsjaelland).",
    en: "Find more ideas at [Visit North Zealand](https://www.visitnorthzealand.com/)."
  }
};

export const shopping = {
  id: "indkoeb",
  title: { da: "Indkøb", en: "Groceries" },
  hint: { da: "Nærmeste butik er 1,5 km væk", en: "The nearest shop is 1.5 km away" },
  shops: [
    {
      name: "Spar Karsemose",
      distance: { da: "1,5 km", en: "1.5 km" },
      url: "https://spar.dk/butik/spar-karsemose",
      text: {
        da: "Tættest på, og med et bredt udvalg af dagligvarer 👌 Godt kød og fint vinudvalg. Fiskevogn i sæsonen på udvalgte dage.",
        en: "The closest one, with a wide range of groceries 👌 Good meat and a nice selection of wine. A fish van comes by on certain days in season."
      }
    },
    {
      name: "Netto",
      distance: { da: "4,5 km", en: "4.5 km" },
      url: "https://www.google.com/maps?hl=en&gl=dk&um=1&ie=UTF-8&fb=1&sa=X&ftid=0x46526cd459d70d2d:0x4c09767304778984",
      text: { da: "I Frederiksværk.", en: "In Frederiksværk." }
    },
    {
      name: "Coop 365",
      distance: { da: "4,6 km", en: "4.6 km" },
      url: "https://maps.app.goo.gl/kQKtK4QYCpwFxk9T9",
      text: { da: "I Liseleje.", en: "In Liseleje." }
    },
    {
      name: "Kvickly",
      distance: { da: "6 km", en: "6 km" },
      url: "https://maps.app.goo.gl/Lwrf47dLSAZfBiXbA",
      text: { da: "I Frederiksværk.", en: "In Frederiksværk." }
    }
  ],
  map: "images/shopmap.jpg",
  mapAlt: {
    da: "Kort over området med sommerhuset markeret med grønt og butikkerne med lilla",
    en: "Map of the area with the summer house marked in green and the shops in purple"
  },
  mapCaption: { da: "Huset er markeret med grønt, butikkerne med lilla.", en: "The house is marked in green, the shops in purple." },
  image: "images/cover-shop.jpg",
  alt: { da: "Kolde flasker på række i et køleskab", en: "Cold bottles lined up in a fridge" }
};
