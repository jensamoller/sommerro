// Hver tekst står på dansk (da) og engelsk (en) ved siden af hinanden. Ret begge.
// **fed**, *kursiv*, [link](https://…) og [internt link](#vand) virker i teksterne.

export const house = {
  title: { da: "Huset", en: "The house" },
  text: [
    {
      da: "Et autentisk træsommerhus midt i skoven. Grunden er stor og naturlig, så her er både ro, dyreliv og god plads til leg.",
      en: "An authentic wooden summer house in the middle of the forest. The plot is large and natural, with peace, wildlife and plenty of room to play."
    }
  ],
  image: "images/house/hus1.jpg",
  alt: { da: "Det sorte sommerhus med rødt tag mellem træerne", en: "The black summer house with its red roof among the trees" },
  factsTitle: { da: "Det finder I her", en: "What you will find here" },
  facts: [
    { da: "Plads til 4 personer, med sengetøj og håndklæder", en: "Room for 4 people, with bed linen and towels" },
    { da: "Brændeovn med fri brænde og en varmepumpe", en: "A wood stove with free firewood, and a heat pump" },
    { da: "Overdækket terrasse og udebruser", en: "A covered terrace and an outdoor shower" },
    { da: "Trampolin, fodboldmål og badminton i haven", en: "A trampoline, a football goal and badminton in the garden" },
    { da: "Hurtigt wifi, TV og streaming", en: "Fast wifi, TV and streaming" },
    { da: "Brætspil til de stille aftener", en: "Board games for quiet evenings" },
    { da: "Gratis parkering ved huset", en: "Free parking at the house" },
    { da: "1,5 km til nærmeste butik", en: "1.5 km to the nearest shop" }
  ]
};

// Billeder ligger i static/images/house (stor) og static/images/house/small (lille) med samme filnavn.
export const gallery = {
  id: "billeder",
  title: { da: "Kom indenfor", en: "Come on in" },
  groups: [
    { id: "huset", name: { da: "Huset", en: "The house" }, photos: [
      { photo: "hus1", wide: true, text: { da: "Huset fra indkørslen", en: "The house from the driveway" } },
      { photo: "hus2", text: { da: "Stenpingvinerne byder velkommen", en: "The stone penguins say welcome" } },
      { photo: "hus3", wide: true, text: { da: "Døren med kransen", en: "The door with the wreath" } },
      { photo: "hus4", text: { da: "Huset gemt mellem træerne", en: "The house tucked in among the trees" } }
    ] },
    { id: "stuen", name: { da: "Stuen", en: "Living room" }, photos: [
      { photo: "stue1", text: { da: "Stuen med udsigt til haven", en: "The living room, looking out at the garden" } },
      { photo: "stue2", text: { da: "Sofaen under vinduerne", en: "The sofa under the windows" } },
      { photo: "stue3", text: { da: "Kurvestolene og TV’et", en: "The wicker chairs and the TV" } },
      { photo: "stue4", text: { da: "Sofahjørnet", en: "The sofa corner" } },
      { photo: "stue5", text: { da: "Fra stuen mod køkkenet", en: "From the living room towards the kitchen" } },
      { photo: "stue6", text: { da: "Spisepladsen ved vinduet", en: "The dining table by the window" } },
      { photo: "stue7", text: { da: "Brændeovnen og varmepumpen", en: "The wood stove and the heat pump" } }
    ] },
    { id: "koekkenet", name: { da: "Køkkenet", en: "Kitchen" }, photos: [
      { photo: "koekken1", text: { da: "Vasken med kig til stuen", en: "The sink, looking through to the living room" } },
      { photo: "koekken2", text: { da: "Komfuret og kaffemaskinen", en: "The cooker and the coffee machine" } },
      { photo: "koekken3", text: { da: "Kopperne på væggen", en: "The mugs on the wall" } },
      { photo: "koekken4", text: { da: "Åbningen mellem stue og køkken", en: "The hatch between the living room and the kitchen" } },
      { photo: "koekken5", text: { da: "Gangen ved siden af køkkenet", en: "The passage beside the kitchen" } }
    ] },
    { id: "vaerelserne", name: { da: "Værelserne", en: "Bedrooms" }, photos: [
      { photo: "vaerelse1", text: { da: "Værelset med dobbeltseng", en: "The room with the double bed" } },
      { photo: "vaerelse2", text: { da: "Kommoden og lampen", en: "The chest of drawers and the lamp" } },
      { photo: "vaerelse3", text: { da: "Værelset med to enkeltsenge", en: "The room with two single beds" } },
      { photo: "vaerelse4", text: { da: "Verdenskortet over sengen", en: "The world map above the bed" } },
      { photo: "vaerelse5", text: { da: "Værelset med det rosa tapet", en: "The room with the rose wallpaper" } }
    ] },
    { id: "badevaerelset", name: { da: "Badeværelset", en: "Bathroom" }, photos: [
      { photo: "bad1", text: { da: "Badeværelset", en: "The bathroom" } },
      { photo: "bad2", text: { da: "Håndvasken", en: "The washbasin" } },
      { photo: "bad3", text: { da: "Bænken under vinduet", en: "The bench under the window" } }
    ] },
    { id: "terrassen", name: { da: "Terrassen", en: "Terrace" }, photos: [
      { photo: "terrasse1", text: { da: "Halvdøren ind til køkkenet", en: "The half-door into the kitchen" } },
      { photo: "terrasse2", text: { da: "Kig ind gennem halvdøren", en: "A peek in over the half-door" } },
      { photo: "terrasse3", text: { da: "Den overdækkede terrasse", en: "The covered terrace" } },
      { photo: "terrasse4", text: { da: "Bordet under taget, med brændeskuret bagved", en: "The table under the roof, with the woodshed behind" } },
      { photo: "terrasse5", text: { da: "Udsigt fra terrassen til haven", en: "The garden seen from the terrace" } },
      { photo: "terrasse6", text: { da: "Udebruseren", en: "The outdoor shower" } },
      { photo: "terrasse7", text: { da: "Terrassedøren ind til stuen", en: "The terrace door into the living room" } },
      { photo: "terrasse8", text: { da: "Kaffe ved bordet udenfor", en: "Coffee at the outdoor table" } }
    ] },
    { id: "haven", name: { da: "Haven", en: "Garden" }, photos: [
      { photo: "have1", text: { da: "Plænen og skuret", en: "The lawn and the shed" } },
      { photo: "have2", text: { da: "Badmintonnettet", en: "The badminton net" } },
      { photo: "have3", wide: true, text: { da: "Fodboldmålet", en: "The football goal" } },
      { photo: "have4", text: { da: "Trampolinen", en: "The trampoline" } },
      { photo: "have5", text: { da: "Haven og træerne omkring den", en: "The garden and the trees around it" } }
    ] }
  ]
};
