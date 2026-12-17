// Every text is in Danish (da) and English (en), side by side. Edit both.
// Texts support **bold**, *italic*, [link](https://…) and [internal link](#water).

export const house = {
  title: { da: "Huset", en: "The house" },
  text: [
    {
      da: "Et autentisk træsommerhus midt i skoven. Grunden er stor og naturlig, så her er både ro, dyreliv og god plads til leg.",
      en: "An authentic wooden summer house in the middle of the forest. The plot is large and natural, with peace, wildlife and plenty of room to play."
    }
  ],
  image: "images/house/house1.jpg",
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

// Photos live in static/images/house (large) and static/images/house/small (small) under the same file name.
export const gallery = {
  id: "photos",
  title: { da: "Kom indenfor", en: "Come on in" },
  groups: [
    { id: "house", name: { da: "Huset", en: "The house" }, photos: [
      { photo: "house1", wide: true, text: { da: "Huset fra indkørslen", en: "The house from the driveway" } },
      { photo: "house2", text: { da: "Stenpingvinerne byder velkommen", en: "The stone penguins say welcome" } },
      { photo: "house3", wide: true, text: { da: "Døren med kransen", en: "The door with the wreath" } },
      { photo: "house4", text: { da: "Huset gemt mellem træerne", en: "The house tucked in among the trees" } }
    ] },
    { id: "living-room", name: { da: "Stuen", en: "Living room" }, photos: [
      { photo: "living-room1", text: { da: "Stuen med udsigt til haven", en: "The living room, looking out at the garden" } },
      { photo: "living-room2", text: { da: "Sofaen under vinduerne", en: "The sofa under the windows" } },
      { photo: "living-room3", text: { da: "Kurvestolene og TV’et", en: "The wicker chairs and the TV" } },
      { photo: "living-room4", text: { da: "Sofahjørnet", en: "The sofa corner" } },
      { photo: "living-room5", text: { da: "Fra stuen mod køkkenet", en: "From the living room towards the kitchen" } },
      { photo: "living-room6", text: { da: "Spisepladsen ved vinduet", en: "The dining table by the window" } },
      { photo: "living-room7", text: { da: "Brændeovnen og varmepumpen", en: "The wood stove and the heat pump" } }
    ] },
    { id: "kitchen", name: { da: "Køkkenet", en: "Kitchen" }, photos: [
      { photo: "kitchen1", text: { da: "Vasken med kig til stuen", en: "The sink, looking through to the living room" } },
      { photo: "kitchen2", text: { da: "Komfuret og kaffemaskinen", en: "The cooker and the coffee machine" } },
      { photo: "kitchen3", text: { da: "Kopperne på væggen", en: "The mugs on the wall" } },
      { photo: "kitchen4", text: { da: "Åbningen mellem stue og køkken", en: "The hatch between the living room and the kitchen" } },
      { photo: "kitchen5", text: { da: "Gangen ved siden af køkkenet", en: "The passage beside the kitchen" } }
    ] },
    { id: "bedrooms", name: { da: "Værelserne", en: "Bedrooms" }, photos: [
      { photo: "bedroom1", text: { da: "Værelset med dobbeltseng", en: "The room with the double bed" } },
      { photo: "bedroom2", text: { da: "Kommoden og lampen", en: "The chest of drawers and the lamp" } },
      { photo: "bedroom3", text: { da: "Værelset med to enkeltsenge", en: "The room with two single beds" } },
      { photo: "bedroom4", text: { da: "Verdenskortet over sengen", en: "The world map above the bed" } },
      { photo: "bedroom5", text: { da: "Værelset med det rosa tapet", en: "The room with the rose wallpaper" } }
    ] },
    { id: "bathroom", name: { da: "Badeværelset", en: "Bathroom" }, photos: [
      { photo: "bathroom1", text: { da: "Badeværelset", en: "The bathroom" } },
      { photo: "bathroom2", text: { da: "Håndvasken", en: "The washbasin" } },
      { photo: "bathroom3", text: { da: "Bænken under vinduet", en: "The bench under the window" } }
    ] },
    { id: "terrace", name: { da: "Terrassen", en: "Terrace" }, photos: [
      { photo: "terrace1", text: { da: "Halvdøren ind til køkkenet", en: "The half-door into the kitchen" } },
      { photo: "terrace2", text: { da: "Kig ind gennem halvdøren", en: "A peek in over the half-door" } },
      { photo: "terrace3", text: { da: "Den overdækkede terrasse", en: "The covered terrace" } },
      { photo: "terrace4", text: { da: "Bordet under taget, med brændeskuret bagved", en: "The table under the roof, with the woodshed behind" } },
      { photo: "terrace5", text: { da: "Udsigt fra terrassen til haven", en: "The garden seen from the terrace" } },
      { photo: "terrace6", text: { da: "Udebruseren", en: "The outdoor shower" } },
      { photo: "terrace7", text: { da: "Terrassedøren ind til stuen", en: "The terrace door into the living room" } },
      { photo: "terrace8", text: { da: "Kaffe ved bordet udenfor", en: "Coffee at the outdoor table" } }
    ] },
    { id: "garden", name: { da: "Haven", en: "Garden" }, photos: [
      { photo: "garden1", text: { da: "Plænen og skuret", en: "The lawn and the shed" } },
      { photo: "garden2", text: { da: "Badmintonnettet", en: "The badminton net" } },
      { photo: "garden3", wide: true, text: { da: "Fodboldmålet", en: "The football goal" } },
      { photo: "garden4", text: { da: "Trampolinen", en: "The trampoline" } },
      { photo: "garden5", text: { da: "Haven og træerne omkring den", en: "The garden and the trees around it" } }
    ] }
  ]
};
