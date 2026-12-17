// Hver tekst står på dansk (da) og engelsk (en) ved siden af hinanden. Ret begge.
// **fed**, *kursiv*, [link](https://…) og [internt link](#vand) virker i teksterne.

export const guide = {
  title: { da: "Guide til huset", en: "Guide to the house" },
  finder: { da: "Hvad leder I efter?", en: "What are you looking for?" }
};

// Hvert kapitel bliver sin egen side. Each chapter becomes its own page.
export const chapters = [
  {
    slug: { da: "ankomst-og-afrejse", en: "arrival-and-departure" },
    title: { da: "Ankomst og afrejse", en: "Arrival and departure" },
    topics: [
      {
        id: "ankomst",
        title: { da: "Check-in og check-ud", en: "Check-in and check-out" },
        hint: { da: "Ind fra kl. 15, ud inden kl. 12", en: "In from 3 pm, out by 12 noon" },
        blocks: [
          { list: [
            { da: "**Check-in:** fra kl. 15.00.", en: "**Check-in:** from 3 pm (15:00)." },
            { da: "**Check-ud:** inden kl. 12.00.", en: "**Check-out:** before 12 noon (12:00)." }
          ] },
          { p: {
            da: "Se også den korte liste over det, I skal huske, [inden I tager hjem](#afrejse).",
            en: "There is also a short list of things to remember [before you leave](#afrejse)."
          } }
        ]
      },
      {
        id: "sengetoej",
        title: { da: "Sengetøj og håndklæder", en: "Bed linen and towels" },
        hint: { da: "Til 4 personer", en: "For 4 people" },
        blocks: [
          { p: {
            da: "Der er dyner, puder, sengetøj og håndklæder til 4 personer i huset.",
            en: "There are duvets, pillows, bed linen and towels for 4 people in the house."
          } }
        ]
      },
      {
        id: "afrejse",
        title: { da: "Inden I tager hjem", en: "Before you leave" },
        hint: { da: "Tre ting at huske", en: "Three things to remember" },
        blocks: [
          { list: [
            { da: "Tjek ud inden kl. 12.00.", en: "Check out before 12 noon." },
            { da: "Sluk for [vandvarmeren](#vand) på badeværelset.", en: "Turn off the [water heater](#vand) in the bathroom." },
            { da: "Log ud af jeres egne konti på [TV’et](#tv).", en: "Log out of your own accounts on [the TV](#tv)." }
          ] }
        ]
      }
    ]
  },
  {
    slug: { da: "varme-og-vand", en: "heating-and-water" },
    title: { da: "Varme og vand", en: "Heating and water" },
    topics: [
      {
        id: "varme",
        title: { da: "Varme", en: "Heating" },
        hint: { da: "Varmepumpe og brændeovn", en: "Heat pump and wood stove" },
        blocks: [
          { p: { da: "Der er to varmekilder i huset.", en: "The house has two sources of heat." } },
          { image: "images/house/stue7.jpg", shape: "low",
            alt: { da: "Brændeovnen ved murstensvæggen og varmepumpen på væggen over spisepladsen", en: "The wood stove by the brick wall and the heat pump on the wall above the dining table" },
            caption: { da: "Brændeovnen til venstre og varmepumpen øverst på væggen.", en: "The wood stove on the left and the heat pump high on the wall." } },
          { h: { da: "Varmepumpe", en: "Heat pump" } },
          { list: [
            {
              da: "Huset har en **Panasonic NZ25YKE** varmepumpe, som både kan varme op og køle ned. Ved nedkøling bør vinduer og døre holdes lukket.",
              en: "The house has a **Panasonic NZ25YKE** heat pump, which can both heat and cool. Keep windows and doors closed when you are cooling."
            },
            {
              da: "Fjernbetjeningen til varmepumpen hænger på væggen ved siden af terrassedøren.",
              en: "The remote control hangs on the wall next to the terrace door."
            },
            {
              da: "[Manual til varmepumpen (PDF)](varmepumpe-manual.pdf)",
              en: "[Heat pump manual (PDF, in Danish)](varmepumpe-manual.pdf)"
            }
          ] },
          { note: {
            da: "Varmepumpen bør IKKE stå på **Auto**, da den så skiftevis vil køle og varme huset op.",
            en: "Do NOT leave the heat pump on **Auto**. It will switch back and forth between cooling and heating the house."
          } },
          { h: { da: "Brændeovn", en: "Wood stove" } },
          { list: [
            {
              da: "Tøm den evt. for aske. Vær sikker på, at der ikke er gløder fra tidligere.",
              en: "Empty out the ash if needed. Make sure there are no embers left from an earlier fire."
            },
            {
              da: "Der er masser af træ i brændeskuret til fri afbenyttelse.",
              en: "There is plenty of wood in the woodshed. Help yourselves."
            },
            {
              da: "Der er en [brændekløver](https://www.kindlingcracker.com/) til at lave pindebrænde til optænding. [Se, hvordan den virker (video)](https://www.youtube.com/watch?v=Ro2wMb7zJ60)",
              en: "There is a [kindling splitter](https://www.kindlingcracker.com/) for making kindling. [See how it works (video)](https://www.youtube.com/watch?v=Ro2wMb7zJ60)"
            },
            {
              da: "Tænd op fra toppen, så undgår I røg i stuen. [Læs om optænding hos Bolius](https://www.bolius.dk/undgaa-roeg-i-stuen-naar-du-fyrer-op-i-braendeovnen-14685), eller [se videoen](https://www.youtube.com/watch?v=pKBKPavw6GE).",
              en: "Light the fire from the top to keep smoke out of the living room. [Watch the video](https://www.youtube.com/watch?v=pKBKPavw6GE) or [read the guide from Bolius](https://www.bolius.dk/undgaa-roeg-i-stuen-naar-du-fyrer-op-i-braendeovnen-14685) (both in Danish)."
            }
          ] }
        ]
      },
      {
        id: "vand",
        title: { da: "Vand", en: "Water" },
        hint: { da: "Varmt vand og vandvarmer", en: "Hot water and the water heater" },
        blocks: [
          { h: { da: "Vandvarmer", en: "Water heater" } },
          { p: {
            da: "Det varme vand kommer fra en vandvarmer, som af gode grunde har begrænset kapacitet. Vi forsøger af den grund (og af miljømæssige grunde) at spare lidt på vandet og tage kortere bade, især hvis der er flere personer, der skal bade efter hinanden. Alternativt kan man vente mellem bade, til der igen er varmt vand.",
            en: "The hot water comes from a water heater, so there is only so much of it at a time. For that reason (and for the environment) we try to save a little water and take shorter showers, especially when several people are showering one after another. You can also wait a while between showers until the water is hot again."
          } },
          { h: { da: "Tænd og sluk", en: "Turning it on and off" } },
          { p: {
            da: "Man tænder og slukker for det varme vand på indersiden af vandvarmeren på badeværelset.",
            en: "You turn the hot water on and off at the switch on the inner side of the water heater in the bathroom."
          } },
          { image: "images/heater.jpg", shape: "portrait",
            alt: { da: "Kontakten til vandvarmeren, markeret med en orange cirkel og pil", en: "The water heater switch, marked with an orange circle and arrow" },
            caption: { da: "Kontakten sidder her.", en: "The switch is here." } },
          { note: { da: "Husk at slukke for vandvarmeren, når I forlader huset.", en: "Remember to turn off the water heater when you leave the house." } }
        ]
      }
    ]
  },
  {
    slug: { da: "wifi-tv-og-musik", en: "wifi-tv-and-music" },
    title: { da: "Wifi, TV og musik", en: "Wifi, TV and music" },
    topics: [
      {
        id: "internet",
        title: { da: "Internet", en: "Internet" },
        hint: { da: "Wifi: SommerRo", en: "Wifi: SommerRo" },
        blocks: [
          { p: { da: "Wifi hedder **SommerRo**. I får koden af os, når I ankommer.", en: "The wifi network is called **SommerRo**. We’ll give you the password when you arrive." } },
          { p: {
            da: "Sommerhuset har en 1000 mbit fiberforbindelse, som bl.a. benyttes til musik, tv-streaming og styring af varmepumpen.",
            en: "The house has a 1000 Mbit fibre connection, which is also used for music, TV streaming and controlling the heat pump."
          } }
        ]
      },
      {
        id: "tv",
        title: { da: "TV og streaming", en: "TV and streaming" },
        hint: { da: "Brug gerne gæstekontiene", en: "Please use the guest profiles" },
        blocks: [
          { p: {
            da: "I er velkomne til at bruge TV’et og streamingtjenesterne frit. Vi anbefaler dog, at I bruger gæstekonti på de enkelte tjenester, så vi kan holde styr på, hvor vi er i vores favoritserier 😀",
            en: "You are welcome to use the TV and the streaming services as you like. We do recommend using the guest profile on each service, so we can keep track of where we are in our favourite series 😀"
          } },
          { p: {
            da: "Vi skifter jævnligt mellem tjenesterne og kan ikke garantere adgang til dem alle, eller at vores logins altid virker. I er dog velkomne til at bruge dem, der er sat op.",
            en: "We switch between services regularly, so we cannot guarantee access to all of them or that our logins always work. You are welcome to use whichever ones are set up."
          } },
          { p: {
            da: "I kan også logge ind med jeres egne konti, hvis I foretrækker det. Husk bare at logge ud igen, før I forlader huset.",
            en: "You can also log in with your own accounts if you prefer. Just remember to log out again before you leave the house."
          } }
        ]
      },
      {
        id: "musik",
        title: { da: "Musik", en: "Music" },
        hint: { da: "Transportabel Sonos-højttaler", en: "Portable Sonos speaker" },
        blocks: [
          { p: {
            da: "I sommerhuset har vi en mindre transportabel højttaler, der er til fri afbenyttelse. Den kan afspille musik fra jeres egen telefon via Bluetooth eller via en app, der benytter diverse tjenester som DR og Spotify.",
            en: "We have a small portable speaker that you are welcome to use. It can play music from your own phone over Bluetooth, or through an app that works with services such as DR (Danish radio) and Spotify."
          } },
          { h: { da: "Afspilning via app", en: "Playing through the app" } },
          { p: {
            da: "Hent evt. [Sonos-appen](https://www.sonos.com/da-dk/controller-app) på mobilen, så kan I styre musikken på højttaleren. I appen skal I forbinde til det “eksisterende system”, som hedder SommerRo. Mobilen skal være på [husets wifi](#internet), for at det fungerer.",
            en: "Download the [Sonos app](https://www.sonos.com/en/controller-app) to control the music from your phone. In the app, connect to the “existing system”, which is called SommerRo. Your phone must be on [the house wifi](#internet) for this to work."
          } },
          { h: { da: "Afspilning via Bluetooth", en: "Playing over Bluetooth" } },
          { p: {
            da: "Forbind telefonen og den transportable højttaler: [Parring af Sonos Roam med Bluetooth](https://support.sonos.com/da-dk/article/pair-sonos-roam-with-bluetooth).",
            en: "Connect your phone to the portable speaker: [Pair Sonos Roam with Bluetooth](https://support.sonos.com/en-us/article/pair-sonos-roam-with-bluetooth)."
          } }
        ]
      }
    ]
  },
  {
    slug: { da: "koekken-og-affald", en: "kitchen-and-waste" },
    title: { da: "Køkken og affald", en: "Kitchen and waste" },
    topics: [
      {
        id: "koekken",
        title: { da: "Køkken", en: "Kitchen" },
        hint: { da: "Brug det, der er i skabene", en: "Use what is in the cupboards" },
        blocks: [
          { list: [
            { da: "Der er viskestykker og karklude i nederste skuffe i køkkenet.", en: "Tea towels and dishcloths are in the bottom kitchen drawer." },
            { da: "Brug gerne alt det, der er i skabene i køkkenet.", en: "Feel free to use everything in the kitchen cupboards." }
          ] },
          { image: "images/house/koekken2.jpg", shape: "wide",
            alt: { da: "Køkkenbordet med kaffemaskine, komfur og ovn", en: "The kitchen counter with a coffee machine, hob and oven" } }
        ]
      },
      {
        id: "affald",
        title: { da: "Affaldssortering", en: "Waste sorting" },
        hint: { da: "Fire slags containere", en: "Four kinds of bins" },
        blocks: [
          { p: {
            da: "Som i de fleste andre kommuner sorterer vi affaldet og har containere til de forskellige typer, som vi beder jer benytte.",
            en: "As in most of Denmark, waste is sorted here. We have a bin for each type and ask you to use them."
          } },
          { list: [
            { da: "Restaffald", en: "General waste (*restaffald*)" },
            { da: "Madaffald", en: "Food waste (*madaffald*)" },
            { da: "Metal", en: "Metal (*metal*)" },
            { da: "Plast og mad- og drikkekartoner", en: "Plastic and food and drink cartons (*plast og mad- og drikkekartoner*)" }
          ] }
        ]
      }
    ]
  },
  {
    slug: { da: "spil-og-have", en: "games-and-garden" },
    title: { da: "Spil og have", en: "Games and garden" },
    topics: [
      {
        id: "spil",
        title: { da: "Spil", en: "Games" },
        hint: { da: "Brætspil, kort og badminton", en: "Board games, cards and badminton" },
        blocks: [
          { list: [
            { da: "Der er brætspil, kort og Yatzy i skabet og kommoden i værelset ved køkkenet.", en: "Board games, cards and Yatzy are in the cupboard and the chest of drawers in the room next to the kitchen." },
            { da: "Der er badmintonnet med tilhørende ketchere og bolde. Almindelige fjerbolde er bedst, når det er vindstille. Ellers er der udendørs bolde, som er de røde.", en: "There is a badminton net with rackets and shuttlecocks. The ordinary shuttlecocks are best when there is no wind. Otherwise use the outdoor ones, which are red." }
          ] },
          { image: "images/cover-games.jpg", shape: "wide",
            alt: { da: "Terninger og træbrikker på et brætspil", en: "Dice and wooden pieces on a board game" } }
        ]
      },
      {
        id: "have",
        title: { da: "Haven", en: "Garden" },
        hint: { da: "Trampolin og fodboldmål", en: "Trampoline and football goal" },
        blocks: [
          { p: { da: "I haven er der trampolin, fodboldmål og plads til badminton.", en: "The garden has a trampoline, a football goal and room for badminton." } },
          { image: "images/house/have3.jpg", shape: "wide",
            alt: { da: "Fodboldmålet på plænen", en: "The football goal on the lawn" } }
        ]
      }
    ]
  }
];
