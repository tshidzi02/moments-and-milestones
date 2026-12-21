const express = require("express");
const router = express.Router();

const PACKAGES = {
  "Girlfriend & Boyfriend Proposals": {
    icon: "✨",
    desc: "Make the question unforgettable. From intimate candlelit setups to full luxury experiences.",
    tiers: [
      { name: "Candlelight Bliss", tier: "Bronze", price: "R1 800", priceValue: 1800,
        includes: ["20 roses (colour of choice)","White flower arrangement","10 balloons (floor & ceiling)","'I Love You' foil balloon","Rose petals scatter (100g)","6 tea-light candles","Lindt 75g chocolate","Setup & transport included"],
        highlight: "Intimate & romantic" },
      { name: "Petal & Promise", tier: "Silver", price: "R3 200", priceValue: 3200,
        includes: ["30 roses (colour of choice)","White or Red arrangement","30 balloons (floor & ceiling)","'Will You Be My GF?' foil","Red + White petals (200g)","12 pillar candles","Lindt 75g x2","Bottle of MCC","Basic dinner set (2 persons)","1 photo frame","Setup & transport included"],
        highlight: "Most popular" },
      { name: "Forever Yours", tier: "Gold", price: "R5 500", priceValue: 5500,
        includes: ["50 roses (choice of colour)","White, Red, Pink or Mix arrangement","50 balloons (floor & ceiling)","Custom message foil balloon","Full heart rose petal path (300g)","24 candles + LED strips","Lindt 200g + truffle box","Premium MCC + glasses","Premium dinner set + centrepiece","'Will You Be My GF?' choc syrup","2 photo frames","Custom framed poem","10-photo heart collage","Mini 5-page scrapbook","Setup + 1hr overtime included"],
        highlight: "The full experience" },
    ]
  },
  "Engagement Proposals": {
    icon: "💍",
    desc: "She said yes. Or she will. Set the scene for a 'Marry Me' moment that lasts a lifetime.",
    tiers: [
      { name: "Ring of Roses", tier: "Bronze", price: "R2 500", priceValue: 2500,
        includes: ["30 roses","White bouquet arrangement","20 balloons (floor & ceiling)","'Marry Me' foil balloon","Simple rose petal scatter","10 pillar candles","Lindt 75g chocolate","Bottle of MCC","Basic dinner set (2 persons)","1 couple photo frame","Setup & transport included"],
        highlight: "Beautifully simple" },
      { name: "Love in Bloom", tier: "Silver", price: "R4 500", priceValue: 4500,
        includes: ["50 roses","White & pink bouquet","40 balloons (floor & ceiling)","'Marry Me' foil balloon","Heart-shaped rose petal floor","20 candles + lanterns","Lindt 200g","Premium MCC x2","Premium dinner set","Custom framed poem","10-photo heart collage","5-page mini scrapbook","Setup & transport included"],
        highlight: "Most popular" },
      { name: "Forever Begins Here", tier: "Gold", price: "R7 500", priceValue: 7500,
        includes: ["80 roses","Full custom bouquet","60 balloons (floor & ceiling)","Oversized 'Marry Me' foil (custom colour)","Rose petal runway + full heart","30 candles + chandelier effect","Luxury truffle box","Moet or Veuve Clicquot","Luxury linen dinner set","Gold-framed custom poem","20-photo collage (lit)","Full 10-page scrapbook","Full balloon arch","Setup + 2hr overtime included"],
        highlight: "The ultimate proposal" },
    ]
  },
  "Birthday Celebrations": {
    icon: "🎂",
    desc: "From hotel room transformations to full party décor — birthdays deserve the best.",
    tiers: [
      { name: "Birthday Glow", tier: "Bronze", price: "R650", priceValue: 650,
        includes: ["10 ceiling balloons","10 floor balloons","HBD/Anniversary banner","Age number foil balloons","6 tea-light candles","Lindt 75g chocolate","Setup & transport included"],
        highlight: "Simple & sweet" },
      { name: "Birthday Luxe", tier: "Silver", price: "R950", priceValue: 950,
        includes: ["20 ceiling balloons","20 floor balloons","2 helium heart balloons","HBD banner (colour of choice)","Oversized age number balloons","Rose petals on bed","Small vase flower arrangement","Lindt 200g","12 pillar candles","Personalised card","Setup & transport included"],
        highlight: "Most popular" },
      { name: "Birthday Royale", tier: "Gold", price: "R1 350", priceValue: 1350,
        includes: ["20 ceiling balloons","15 floor balloons","4 helium heart balloons","Custom colour HBD banner","Oversized foil age numbers","Red + white rose petals on bed","Full table centrepiece arrangement","Lindt + custom sweet jar","20 candles + LED lights","Full balloon arch","Mini 5-page scrapbook","Setup & transport included"],
        highlight: "The full birthday experience" },
    ]
  },
  "Valentine's Day": {
    icon: "❤️",
    desc: "Surprise the one you love with a room transformed into a Valentine's paradise.",
    tiers: [
      { name: "Sweetheart Bliss", tier: "Bronze", price: "R3 000", priceValue: 3000,
        includes: ["Ceiling + heart balloons","16-inch 'I Love You' foil","Rose petals scatter (100g)","6 tea-light candles","12-rose flower arrangement","Lindt 75g chocolate","Setup & transport included"],
        highlight: "Sweetheart classic" },
      { name: "Love's Delight", tier: "Silver", price: "R4 500", priceValue: 4500,
        includes: ["Ceiling + heart balloons","16-inch 'I Love You' foil","Heart-shaped rose petals (200g)","12 pillar candles","24-rose arrangement","Lindt 200g","Bottle of MCC","Setup & transport included"],
        highlight: "Most popular" },
      { name: "Romance Bliss", tier: "Gold", price: "R8 000", priceValue: 8000,
        includes: ["Full ceiling + heart balloon display","Oversized 36-inch 'I Love You' foil","Full rose petal pathway (300g)","24 candles + lanterns","100 roses + 50-rose centrepiece","Lindt 200g + choc-dipped strawberries","Premium MCC","Premium dinner set (2 persons)","Large teddy bear","Setup & transport included"],
        highlight: "The ultimate Valentine's" },
    ]
  },
  "Anniversaries": {
    icon: "🥂",
    desc: "Celebrate the years that brought you here. Elegant, intimate and deeply personal setups.",
    tiers: [
      { name: "Golden Memory", tier: "Bronze", price: "R2 200", priceValue: 2200,
        includes: ["20 floor + ceiling balloons","'Happy Anniversary' foil","Rose petals scatter (100g)","15-rose vase arrangement","8 pillar candles","Lindt 75g","Bottle of MCC","Basic dinner set (2 persons)","1 photo frame","Setup & transport included"],
        highlight: "Elegantly simple" },
      { name: "Timeless Love", tier: "Silver", price: "R4 000", priceValue: 4000,
        includes: ["30 floor + ceiling balloons","Oversized 'Happy Anniversary' foil","Heart-shaped rose petals (200g)","30-rose arrangement","16 candles + lanterns","Lindt 200g","Premium MCC","Premium dinner set","2 photo frames","Personalised poem","5-page mini scrapbook","Setup & transport included"],
        highlight: "Most popular" },
      { name: "Forever After", tier: "Gold", price: "R6 500", priceValue: 6500,
        includes: ["50 floor + ceiling balloons","Oversized anniversary foil","Rose petal runway + heart (300g)","50-rose centrepiece","30 candles + chandelier effect","Luxury truffle box","Moet or Veuve Clicquot","Luxury linen dinner set","3 frames + LED surround","Gold-framed poem","Full 10-page scrapbook","Full balloon arch","Setup + overtime included"],
        highlight: "The ultimate anniversary" },
    ]
  }
};

const BYO_ITEMS = {
  Flowers: [
    { name:"Roses x20 stems", price:"R250", value:250 }, { name:"Roses x30 stems", price:"R360", value:360 }, { name:"Roses x50 stems", price:"R580", value:580 },
    { name:"Lilies x10 stems", price:"R175", value:175 }, { name:"Sunflowers x10", price:"R120", value:120 }, { name:"Tulips (white) x25", price:"R155", value:155 },
    { name:"Peonies x24", price:"R200", value:200 }, { name:"Calla Lilies x20", price:"R140", value:140 }, { name:"Chrysanthemums x16", price:"R110", value:110 },
    { name:"Baby's Breath x50", price:"R100", value:100 }, { name:"Orchids x6", price:"R140", value:140 }, { name:"Hydrangeas x6", price:"R150", value:150 },
    { name:"Vine/Green Fillers", price:"R100", value:100 }, { name:"Custom Arrangement (labour)", price:"R200", value:200 },
  ],
  Chocolates: [
    { name:"Lindt Milk 75g", price:"R58", value:58 }, { name:"Lindt Milk 200g", price:"R108", value:108 },
    { name:"Ferrero Rocher 16-pack", price:"R135", value:135 }, { name:"Luxury truffle box", price:"R215", value:215 },
    { name:"Choc-dipped strawberries (6)", price:"R125", value:125 },
  ],
  Balloons: [
    { name:"Setup x10 (floor+ceiling)", price:"R240", value:240 }, { name:"Setup x30 (floor+ceiling)", price:"R400", value:400 }, { name:"Setup x50 (floor+ceiling)", price:"R575", value:575 },
    { name:"Red latex x50 (10\")", price:"R39", value:39 }, { name:"White latex x50 (10\")", price:"R32", value:32 }, { name:"Pink x90", price:"R93", value:93 },
    { name:"Champagne x100", price:"R50", value:50 }, { name:"Pearlescent white x100", price:"R100", value:100 }, { name:"Silver x50", price:"R71", value:71 },
    { name:"'Happy Birthday' foil", price:"R29", value:29 }, { name:"'I Love You' foil", price:"R27", value:27 }, { name:"'Marry Me' foil", price:"R65", value:65 },
    { name:"'Will You Be My GF?' foil", price:"R160", value:160 }, { name:"'Happy Anniversary' foil", price:"R41", value:41 },
    { name:"Heart balloons x20", price:"R56", value:56 }, { name:"Balloon arch (installed)", price:"R450", value:450 },
  ],
  "Rose Petals": [
    { name:"Red petals x1000 (scatter)", price:"R35", value:35 }, { name:"White petals x1000 (scatter)", price:"R35", value:35 },
    { name:"Red+White heart shape", price:"R100", value:100 }, { name:"Full runway + heart", price:"R175", value:175 },
  ],
  Candles: [
    { name:"Tea-lights x6", price:"R40", value:40 }, { name:"Pillar candles x12", price:"R100", value:100 },
    { name:"LED fairy lights (2m)", price:"R70", value:70 }, { name:"Floating candles x6", price:"R65", value:65 },
    { name:"Lanterns x2", price:"R150", value:150 },
  ],
  Extras: [
    { name:"MCC (standard)", price:"R115", value:115 }, { name:"Premium MCC/Moet", price:"R350", value:350 },
    { name:"Dinner set for 2 (basic)", price:"R175", value:175 }, { name:"Dinner set for 2 (premium)", price:"R375", value:375 },
    { name:"Photo frame", price:"R75", value:75 }, { name:"Framed poem (custom)", price:"R125", value:125 },
    { name:"Heart photo collage (10)", price:"R175", value:175 }, { name:"Mini scrapbook (5pg)", price:"R250", value:250 },
    { name:"Full scrapbook (10pg)", price:"R425", value:425 }, { name:"Large teddy bear", price:"R200", value:200 },
    { name:"'Will You Be My GF?' choc syrup", price:"R100", value:100 }, { name:"Custom handmade card", price:"R65", value:65 },
    { name:"Labour/transport base", price:"R300", value:300 }, { name:"Extra setup hour", price:"R150", value:150 },
  ],
};

// GET /api/packages
router.get("/", (req, res) => {
  res.json({ data: PACKAGES });
});

// GET /api/packages/byo
router.get("/byo", (req, res) => {
  res.json({ data: BYO_ITEMS });
});

// GET /api/packages/:serviceKey
router.get("/:serviceKey", (req, res) => {
  const key = decodeURIComponent(req.params.serviceKey);
  const pkg = PACKAGES[key];
  if (!pkg) return res.status(404).json({ error: "Package not found" });
  res.json(pkg);
});

module.exports = router;
