// Every text is in Danish (da) and English (en), side by side. Edit both.
// Texts support **bold**, *italic*, [link](https://…) and [internal link](#water).

export const visit = {
  id: "visit",
  title: { da: "Et besøg værd", en: "Worth a visit" },
  hint: { da: "Strande, skov, havne og caféer", en: "Beaches, forest, harbours and cafés" },
  image: "images/cover-visit.jpg",
  alt: { da: "Et hvidt fyrtårn og Dannebrog ved kysten", en: "A white lighthouse and the Danish flag by the coast" },
  photos: [
    { photo: "nature1", wide: true, text: { da: "Vandet bag sivene", en: "The water beyond the reeds" } },
    { photo: "nature2", text: { da: "Stranden med det lille grønne hus", en: "The beach with the little green hut" } },
    { photo: "nature3", text: { da: "En åbning i sivene", en: "An opening in the reeds" } },
    { photo: "nature4", text: { da: "En stabel sten på stranden", en: "A stack of stones on the beach" } }
  ],
  places: [
    { name: { da: "Tinggårdens café og bageri", en: "Tinggården café and bakery" }, url: "https://tinggarden.dk/" },
    {
      name: "Liseleje",
      url: {
        da: "https://www.visitnordsjaelland.dk/nordsjaelland/byer-steder/liseleje-badeferie-ved-nordkysten",
        en: "https://www.visitnorthzealand.com/north-zealand/cities/liseleje-seaside-holidays-on-the-north-coast"
      },
      text: {
        da: "Små hyggelige butikker, kaffebar, restauranter og en fin strand. Parkering ved stranden tæt på hovedgaden.",
        en: "Cosy little shops, a coffee bar, restaurants and a lovely beach. You can park by the beach, close to the main street."
      }
    },
    { name: { da: "Tisvildeleje Hovedgade", en: "Tisvildeleje main street" } },
    {
      name: "Troldeskoven",
      url: {
        da: "https://www.visitnordsjaelland.dk/nordsjaelland/det-sker/troldeskoven-danmarks-aeldste-fyrreskov-gdk964047",
        en: "https://www.visitnorthzealand.com/north-zealand/explore/troldeskoven-denmarks-oldest-pine-forest-gdk964047"
      },
      text: { da: "I Tisvildeleje.", en: "The “Troll Forest” in Tisvildeleje." }
    },
    {
      name: { da: "Tisvildeleje strand", en: "Tisvildeleje beach" },
      url: {
        da: "https://www.visitnordsjaelland.dk/nordsjaelland/byer-steder/tisvildeleje-historisk-badeby-ved-den-danske-riviera",
        en: "https://www.visitnorthzealand.com/north-zealand/cities/tisvildeleje-historic-seaside-town-on-the-danish-riviera"
      }
    },
    {
      name: { da: "Stængehus strand", en: "Stængehus beach" },
      url: "https://maps.app.goo.gl/viDfKrXZK4AuT6L57",
      text: {
        da: "Den nærmeste strand, hvis I vil have en dukkert. Man kan køre dertil gennem plantagen.",
        en: "The closest beach for a swim. You can drive there through the plantation."
      }
    },
    {
      name: { da: "Knud Rasmussens Hus", en: "Knud Rasmussen’s House" },
      url: {
        da: "https://www.visitnordsjaelland.dk/nordsjaelland/det-sker/knud-rasmussens-hus-polarforsker-og-groenlandsfarer-gdk619756",
        en: "https://www.visitnorthzealand.com/north-zealand/explore/knud-rasmussens-house-visit-the-polar-explorers-iconic-home-in-hundested-gdk619756"
      },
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
    {
      name: "Gilleleje",
      url: {
        da: "https://www.visitnordsjaelland.dk/nordsjaelland/byer-steder/gilleleje-fiskerbyen-paa-toppen-af-nordsjaelland",
        en: "https://www.visitnorthzealand.com/north-zealand/cities/gilleleje-fishing-town-on-the-northern-coast-of-north-zealand"
      }
    },
    {
      name: "Hornbæk",
      url: {
        da: "https://www.visitcopenhagen.dk/koebenhavn/omraader/helsingoer/ting-at-lave-i-hornbaek",
        en: "https://www.visitcopenhagen.com/copenhagen/areas/helsingor/things-to-do-in-hornbaek"
      }
    }
  ],
  more: {
    da: "Find mere inspiration hos [VisitNordsjælland](https://www.visitnordsjaelland.dk/nordsjaelland).",
    en: "Find more ideas at [Visit North Zealand](https://www.visitnorthzealand.com/)."
  }
};

export const shopping = {
  id: "groceries",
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
