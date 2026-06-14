export interface Product {
  id: string;
  brand: string;
  model: string;
  type: "watch" | "jewelry";
  price: string;
  availability: "Available" | "Reserved" | "In Transit" | "Acquired";
  image: string;
  specs: {
    [key: string]: string;
  };
}

export const mockProducts: Product[] = [
  {
    id: "ap-royal-oak-openworked",
    brand: "Audemars Piguet",
    model: "Royal Oak Double Balance Wheel Openworked",
    type: "watch",
    price: "£145,000",
    availability: "Available",
    image: "/assets/products/475824088_18090637357557056_6045718502855486264_n (1).jpg",
    specs: {
      Case: "41mm 18k Frosted White Gold",
      Dial: "Slate Grey Openworked, Pink Gold Hands",
      Movement: "Automatic Calibre 3132",
      Condition: "Unworn 2026 (Box & Papers)"
    }
  },
  {
    id: "rolex-daytona-rainbow",
    brand: "Rolex",
    model: "Cosmograph Daytona 'Rainbow' Rose Gold",
    type: "watch",
    price: "£420,000",
    availability: "In Transit",
    image: "/assets/products/476432644_1829671981188391_7777518501267256692_n (1).jpg",
    specs: {
      Case: "40mm 18k Everose Gold",
      Bezel: "36 Baguette-Cut Rainbow Sapphires",
      Dial: "Black Lacquer, Diamond-Set Hours",
      Condition: "Collector Grade (Mint)"
    }
  },
  {
    id: "rm-1103-mclaren",
    brand: "Richard Mille",
    model: "RM 11-03 Flyback Chronograph McLaren Carbon",
    type: "watch",
    price: "£295,000",
    availability: "Available",
    image: "/assets/products/486673421_577675541989565_505391099105838201_n (1).jpg",
    specs: {
      Case: "Carbon TPT & Orange Quartz TPT",
      Dial: "Skeletonized Dial, High-Visibility Hands",
      Movement: "Calibre RMAC3 Automatic",
      Condition: "Unworn 2025"
    }
  },
  {
    id: "pp-nautilus-blue",
    brand: "Patek Philippe",
    model: "Nautilus 5711/1A-010 Classic Blue Dial",
    type: "watch",
    price: "£110,000",
    availability: "Reserved",
    image: "/assets/products/500288698_1229972801842035_6145526371360903892_n.jpg",
    specs: {
      Case: "40mm Oystersteel",
      Dial: "Horizontal Embossed Blue Gradient",
      Movement: "Calibre 324 S C Automatic",
      Condition: "Pre-owned 2022 (Excellent)"
    }
  },
  {
    id: "patek-aquanaut-khaki",
    brand: "Patek Philippe",
    model: "Aquanaut Chronograph 5968G Khaki Green",
    type: "watch",
    price: "£125,000",
    availability: "Available",
    image: "/assets/products/610150716_1434254365087589_5729059867071767650_n.jpg",
    specs: {
      Case: "42.2mm 18k White Gold",
      Dial: "Khaki Green Embossed, Gold Applied Numerals",
      Strap: "Matching Green Composite Strap",
      Condition: "Unworn 2026"
    }
  },
  {
    id: "jacob-astronomia-sky",
    brand: "Jacob & Co.",
    model: "Astronomia Sky Tourbillon 3D",
    type: "watch",
    price: "£680,000",
    availability: "Available",
    image: "/assets/products/615269794_17842004022681782_4835440692158535695_n.jpg",
    specs: {
      Case: "47mm 18k Rose Gold & Curved Sapphire Crystal",
      Movement: "Calibre JCAM11 Manual Winding Tourbillon",
      Functions: "3D Gravitational Triple Axis Tourbillon",
      Condition: "New / Bespoke Order"
    }
  },
  {
    id: "bespoke-vvs-cushion-ring",
    brand: "Mafioso Fine Jewelz",
    model: "Cushion-Cut VVS1 Yellow Diamond Ring",
    type: "jewelry",
    price: "£85,000",
    availability: "Available",
    image: "/assets/products/619991459_870329932295959_21626841659992945_n.jpg",
    specs: {
      Carats: "6.40ct Center Fancy Intense Yellow Diamond",
      Setting: "Platinum Band with Trillion-Cut Side Diamonds",
      Clarity: "VVS1 (GIA Certified)",
      Cut: "Excellent Cushion Brilliant"
    }
  },
  {
    id: "emerald-cut-tennis-necklace",
    brand: "Mafioso Fine Jewelz",
    model: "Emerald-Cut Flawless Diamond Tennis Necklace",
    type: "jewelry",
    price: "£190,000",
    availability: "Available",
    image: "/assets/products/621125988_17843675217681782_7964027211810401585_n.jpg",
    specs: {
      Carats: "42.50ct Total Weight D-F Colorless Diamonds",
      Metal: "18k Liquid White Gold Setting",
      Clarity: "VVS-IF Assorted",
      Length: "16.5 Inches"
    }
  },
  {
    id: "rm-3503-nadal",
    brand: "Richard Mille",
    model: "RM 35-03 Automatic Rafael Nadal White Quartz",
    type: "watch",
    price: "£265,000",
    availability: "In Transit",
    image: "/assets/products/621449528_895679089815037_3811382286040269201_n.jpg",
    specs: {
      Case: "White Quartz TPT & Carbon TPT",
      Movement: "Calibre RMAL2 with Butterfly Rotor",
      Dial: "Skeletonized Titanium, Sports Orange Accents",
      Condition: "Unworn 2026"
    }
  },
  {
    id: "daytona-platinum-baguette",
    brand: "Rolex",
    model: "Cosmograph Daytona 126506 Platinum Baguette",
    type: "watch",
    price: "£118,000",
    availability: "Available",
    image: "/assets/products/623095774_18125755780557056_7158002321520812888_n.jpg",
    specs: {
      Case: "40mm 950 Platinum, Open Caseback",
      Dial: "Ice Blue Dial, 8 Baguette Diamond Markers",
      Bezel: "Chestnut Brown Cerachrom Ceramic Rim",
      Condition: "Unworn 2025"
    }
  },
  {
    id: "cartier-santos-iced",
    brand: "Cartier",
    model: "Santos de Cartier XL Iced-Out VVS Diamonds",
    type: "watch",
    price: "£48,000",
    availability: "Available",
    image: "/assets/products/624643345_18126268120557056_6640496904787464198_n.jpg",
    specs: {
      Case: "40mm Custom Pave Set Stainless Steel",
      Diamonds: "28.50ct Hand-Set Round VVS Brilliant Cut",
      Dial: "Fully Pave Iced Dial, Roman Numerals",
      Condition: "Custom Bespoke Build (Mint)"
    }
  },
  {
    id: "vvs-pear-drop-earrings",
    brand: "Mafioso Fine Jewelz",
    model: "Bespoke Pear-Cut Diamond Chandelier Earrings",
    type: "jewelry",
    price: "£75,000",
    availability: "Available",
    image: "/assets/products/626058142_17846290884681782_6123853676938834947_n.jpg",
    specs: {
      Carats: "12.80ct Combined Weight D-Color Diamonds",
      Design: "Three-tier articulating platinum mountings",
      Clarity: "VVS2-VVS1",
      Certificate: "Double GIA Certification Included"
    }
  },
  {
    id: "rolex-gmt-master-ii-gold",
    brand: "Rolex",
    model: "GMT-Master II 126718GRNR 18k Yellow Gold",
    type: "watch",
    price: "£42,500",
    availability: "Acquired",
    image: "/assets/products/639768899_1226931379582435_5669415337838444186_n.jpg",
    specs: {
      Case: "40mm 18k Yellow Gold",
      Bezel: "Grey & Black Cerachrom Ceramic Inlay",
      Bracelet: "Jubilee Bracelet 18k Gold",
      Condition: "Unworn 2025"
    }
  },
  {
    id: "emerald-vvs1-platinum-ring",
    brand: "Mafioso Fine Jewelz",
    model: "Bespoke Emerald-Cut Colombian Emerald Ring",
    type: "jewelry",
    price: "£95,000",
    availability: "Available",
    image: "/assets/products/670895674_1478367627254721_5093093654892118635_n.jpg",
    specs: {
      Center: "4.80ct Certified No-Oil Colombian Emerald",
      Shoulders: "Twin Baguette Diamonds 1.2ctw",
      Metal: "950 Platinum & 18k Yellow Gold claw inserts",
      Condition: "Investment Grade Gemstone"
    }
  },
  {
    id: "patek-world-time-5231j",
    brand: "Patek Philippe",
    model: "World Time 5231J Cloisonne Enamel Dial",
    type: "watch",
    price: "£138,000",
    availability: "Available",
    image: "/assets/products/673827037_1266596042265578_6356401723757808462_n.jpg",
    specs: {
      Case: "38.5mm 18k Yellow Gold",
      Dial: "Hand-crafted Grand Feu Cloisonné Enamel Center Map",
      Functions: "24-Time Zone World Time Indicator",
      Condition: "Collector Grade (Double Boxed)"
    }
  },
  {
    id: "ap-royal-oak-chrono-gold",
    brand: "Audemars Piguet",
    model: "Royal Oak Chronograph 18k Yellow Gold",
    type: "watch",
    price: "£67,000",
    availability: "Available",
    image: "/assets/products/686281805_1535662337903927_6221901172189905796_n (1).jpg",
    specs: {
      Case: "41mm 18k Yellow Gold",
      Dial: "Green 'Grande Tapisserie' Face, Gold Counters",
      Movement: "Calibre 4401 Flyback Chronograph",
      Condition: "Pre-owned 2024 (Box & Tags)"
    }
  }
];
