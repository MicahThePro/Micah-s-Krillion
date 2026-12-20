// Independently assembled local puzzle bank. No R2 bucket and no reference sync.
// Open categories hold a large curated list of ordinary answers and aliases.
// They are not a claim that every conceivable answer is present.
export const BANK_SOURCE = "Micah's Krillion local bank";
export const BANK_VERSION = 4;

export const BANK = [
  {
    id: "planets",
    text: "Name a planet in the Solar System",
    answers: [
      {
        answer: "Mercury",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Venus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Earth",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mars",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jupiter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saturn",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Uranus",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Neptune",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "months",
    text: "Name a month of the year",
    answers: [
      {
        answer: "January",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "February",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "March",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "April",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "May",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "June",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "July",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "August",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "September",
        tier: "rare",
        aliases: []
      },
      {
        answer: "October",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "November",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "December",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "weekdays",
    text: "Name a day of the week",
    answers: [
      {
        answer: "Monday",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tuesday",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wednesday",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thursday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Friday",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Saturday",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Sunday",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "chess",
    text: "Name a chess piece",
    answers: [
      {
        answer: "Pawn",
        tier: "plankton",
        aliases: [
          "pawns"
        ]
      },
      {
        answer: "Knight",
        tier: "plankton",
        aliases: [
          "horse",
          "horses"
        ]
      },
      {
        answer: "Bishop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rook",
        tier: "deepcut",
        aliases: [
          "castle",
          "castles"
        ]
      },
      {
        answer: "Queen",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "King",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "continents",
    text: "Name a continent",
    answers: [
      {
        answer: "Asia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Africa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Europe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "North America",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "South America",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Australia",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Antarctica",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "oceans",
    text: "Name an ocean",
    answers: [
      {
        answer: "Pacific Ocean",
        tier: "plankton",
        aliases: [
          "Pacific"
        ]
      },
      {
        answer: "Atlantic Ocean",
        tier: "tooclever",
        aliases: [
          "Atlantic"
        ]
      },
      {
        answer: "Indian Ocean",
        tier: "deepcut",
        aliases: [
          "Indian"
        ]
      },
      {
        answer: "Southern Ocean",
        tier: "deepcut",
        aliases: [
          "Southern"
        ]
      },
      {
        answer: "Arctic Ocean",
        tier: "krillion",
        aliases: [
          "Arctic"
        ]
      }
    ]
  },
  {
    id: "colors",
    text: "Name a color",
    answers: [
      {
        answer: "Red",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yellow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orange",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Purple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pink",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brown",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Black",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "White",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gray",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gold",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Silver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Teal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Navy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Maroon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beige",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ivory",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Turquoise",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Magenta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Violet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Indigo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cyan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lavender",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coral",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crimson",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scarlet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Olive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mint",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Peach",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Khaki",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Burgundy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lilac",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aqua",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mustard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Charcoal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Copper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bronze",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apricot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Azure",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brick",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canary",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Celadon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cerulean",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Champagne",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chartreuse",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chestnut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chocolate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cinnamon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cobalt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coffee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cream",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Denim",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Emerald",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Espresso",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Forest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fuchsia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Garnet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jade",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mauve",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mint green",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moss",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ochre",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Onyx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Orchid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pearl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Periwinkle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raspberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rose",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ruby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rust",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salmon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sapphire",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sepia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sienna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Slate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tangerine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taupe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Terracotta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Topaz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Umber",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vanilla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vermilion",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wheat",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wine",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "pizza",
    text: "Name a pizza topping",
    answers: [
      {
        answer: "Pepperoni",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mushroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Onion",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sausage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bacon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Olive",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ham",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pineapple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spinach",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tomato",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garlic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basil",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chicken",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Anchovy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jalapeno",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Artichoke",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Broccoli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Corn",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Feta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ricotta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prosciutto",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Salami",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arugula",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pesto",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mozzarella",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pepperoncini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sundried tomato",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Meatball",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eggplant",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zucchini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oregano",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Parmesan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gorgonzola",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capicola",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chorizo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roasted pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red onion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green olive",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mushrooms",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Onions",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Olives",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Peppers",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tomatoes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anchovies",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jalapenos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sun dried tomato",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meatballs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black olive",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black olives",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green olives",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sausage crumble",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ground beef",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beef",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meat sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Barbecue chicken",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buffalo chicken",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hot honey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ricotta cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goat cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burrata",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fontina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheddar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Provolone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asiago",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banana pepper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banana peppers",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bell pepper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Green pepper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red pepper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mushroom slice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caramelized onion",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shallot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leek",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Potato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Truffle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pancetta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pepperoni cup",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canadian bacon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sopressata",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nduja",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shrimp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tuna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ranch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alfredo",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Marinara",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Hot sauce",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "instruments",
    text: "Name a musical instrument",
    answers: [
      {
        answer: "Piano",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Guitar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Violin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Drums",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flute",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trumpet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Saxophone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cello",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clarinet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Harp",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trombone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tuba",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oboe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bassoon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Banjo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ukulele",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Harmonica",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Accordion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Xylophone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tambourine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bagpipes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mandolin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Organ",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Recorder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Viola",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Double bass",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "French horn",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Piccolo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Timpani",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marimba",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bongo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Conga",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sitar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lute",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Harpsichord",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Synthesizer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triangle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Castanets",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Didgeridoo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bongos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Congas",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bass guitar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electric guitar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Acoustic guitar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Keyboard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cymbals",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snare",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snare drum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bass drum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bells",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Glockenspiel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vibraphone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kalimba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harmonium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Melodica",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kazoo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ocarina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pan flute",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bugle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cornet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Euphonium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "English horn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bass clarinet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Contrabassoon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Harp guitar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lyre",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zither",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dulcimer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Balalaika",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bouzouki",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charango",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Erhu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Koto",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shamisen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tabla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Djembe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cajon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steel drum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steel drums",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Handpan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Theremin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bagpipe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fiddle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Upright bass",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sousaphone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Piccolo trumpet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whistle",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Tin whistle",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Jaw harp",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "states",
    text: "Name a U.S. state",
    answers: [
      {
        answer: "Alabama",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alaska",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Arizona",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Arkansas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "California",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Colorado",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Connecticut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Delaware",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Florida",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Georgia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hawaii",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Idaho",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Illinois",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Indiana",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iowa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kansas",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kentucky",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Louisiana",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Maine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Maryland",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Massachusetts",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Michigan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Minnesota",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mississippi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Missouri",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Montana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nebraska",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nevada",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "New Hampshire",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "New Jersey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "New Mexico",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "New York",
        tier: "rare",
        aliases: []
      },
      {
        answer: "North Carolina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "North Dakota",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ohio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oklahoma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oregon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pennsylvania",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhode Island",
        tier: "rare",
        aliases: []
      },
      {
        answer: "South Carolina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "South Dakota",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tennessee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Utah",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vermont",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Virginia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Washington",
        tier: "rare",
        aliases: []
      },
      {
        answer: "West Virginia",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wisconsin",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wyoming",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "trees",
    text: "Name a type of tree",
    answers: [
      {
        answer: "Oak",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Maple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Birch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Willow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cedar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spruce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fir",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elm",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ash",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beech",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cherry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Apple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Palm",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Redwood",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sequoia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aspen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Walnut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hickory",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cypress",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Magnolia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dogwood",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sycamore",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Poplar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Juniper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hemlock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Alder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chestnut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Olive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Baobab",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Larch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yew",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Holly",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hazel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pecan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Teak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mahogany",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ebony",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Banyan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ginkgo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cottonwood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Locust",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sassafras",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Acacia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Basswood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bay",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bottlebrush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boxwood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buckeye",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Catalpa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chinaberry",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crape myrtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Douglas fir",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Elder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eucalyptus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Frangipani",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hawthorn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hazelnut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ironwood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jacaranda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Joshua tree",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Katsura",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Linden",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Madrone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mangrove",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mesquite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mimosa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monkey puzzle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mulberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Myrtle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oak tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Olive tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Orange tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pacific yew",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palmetto",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paper birch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pawpaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Persimmon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pine tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pistachio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ponderosa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quaking aspen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red maple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red oak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rowan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rubber tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sandalwood",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Serviceberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silver maple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sourwood",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sugar maple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sumac",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sweetgum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tamarack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tulip tree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tupelo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "White oak",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "White pine",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Willow tree",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "board",
    text: "Name a board game",
    answers: [
      {
        answer: "Chess",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Checkers",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monopoly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scrabble",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Risk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sorry",
        tier: "plankton",
        aliases: [
          "sorry!"
        ]
      },
      {
        answer: "Battleship",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Connect Four",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Candy Land",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chutes and Ladders",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Game of Life",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trouble",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Operation",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Catan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ticket to Ride",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pandemic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Azul",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carcassonne",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Codenames",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Backgammon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Go",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mahjong",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stratego",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sequence",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mouse Trap",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guess Who",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dominion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wingspan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Splendor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Othello",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mancala",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ludo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chinese Checkers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Parcheesi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Patchwork",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kingdomino",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Agricola",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Puerto Rico",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cluedo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Connect 4",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Candyland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snakes and Ladders",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Game of Life",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Settlers of Catan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mah jongg",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mousetrap",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pachisi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jenga",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Twister",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pictionary",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Taboo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scattergories",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Balderdash",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apples to Apples",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cards Against Humanity",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Exploding Kittens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boggle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "bananagrams",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ticket to Ride Europe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pandemic Legacy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Terraforming Mars",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gloomhaven",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spirit Island",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Root",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Everdell",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "7 Wonders",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seven Wonders",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Small World",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Catan Junior",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hungry Hungry Hippos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pretty Pretty Princess",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kerplunk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Life",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pay Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Axis and Allies",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Diplomacy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Acquire",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Power Grid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alhambra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kingdom Builder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ascension",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Star Realms",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sushi Go",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Love Letter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coup",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Resistance",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Avalon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Werewolf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mafia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dixit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Telestrations",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Codenames Pictures",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Just One",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wavelength",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Decrypto",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sagrada",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cascadia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Calico",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Queendomino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Photosynthesis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Viticulture",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ark Nova",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brass",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Great Western Trail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scythe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Terra Mystica",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gaia Project",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Concordia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caverna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Le Havre",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Castles of Burgundy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Race for the Galaxy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roll for the Galaxy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Istanbul",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Century Spice Road",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Santorini",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Onitama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quoridor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blokus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Qwirkle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cranium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trivial Pursuit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scene It",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Catch Phrase",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Headbanz",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "breakfast",
    text: "Name a breakfast food",
    answers: [
      {
        answer: "Eggs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Toast",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bacon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pancakes",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Waffles",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oatmeal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cereal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yogurt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bagel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Muffin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Granola",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fruit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sausage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hash browns",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Omelet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crepe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Biscuit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grits",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "French toast",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Smoothie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Croissant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Donut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Porridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Breakfast burrito",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Avocado toast",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "English muffin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hash",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Congee",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chilaquiles",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Breakfast sandwich",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fruit salad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cottage cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Smoked salmon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pancake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Waffle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bagel sandwich",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Granola bar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Breakfast taco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Belgian waffle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cinnamon roll",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Egg",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yoghurt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bagels",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Muffins",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hash brown",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Omelette",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crepes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Biscuits",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Doughnut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cinnamon rolls",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pop tart",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pop-Tart",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toaster pastry",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breakfast pizza",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Quiche",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Frittata",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Huevos rancheros",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eggs benedict",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scrambled eggs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fried egg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fried eggs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boiled egg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Poached egg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sunny side up",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Over easy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hashbrown",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Home fries",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breakfast potatoes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Danish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bear claw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coffee cake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Banana bread",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yogurt parfait",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Parfait",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Acai bowl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Overnight oats",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chia pudding",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Granola bowl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast bowl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sausage biscuit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sausage egg muffin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast wrap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast quesadilla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bagel and cream cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cream cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jelly",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maple syrup",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peanut butter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Milk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Orange juice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hot chocolate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chocolate milk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grapefruit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Berries",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Strawberries",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blueberries",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Apple slices",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Melon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kolache",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kolaches",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast sausage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canadian bacon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ham",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tofu scramble",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast casserole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Strata",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dutch baby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blintz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blintzes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheese danish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Croissant sandwich",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Churro",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Beignet",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Beignets",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "olympic",
    text: "Name an Olympic sport",
    answers: [
      {
        answer: "Swimming",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gymnastics",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Track",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Soccer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basketball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Volleyball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tennis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Boxing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wrestling",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rowing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cycling",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Diving",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fencing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Archery",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Judo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Taekwondo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Weightlifting",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Surfing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skateboarding",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Golf",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rugby",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Handball",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Badminton",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Table tennis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sailing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Equestrian",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Triathlon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water polo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Canoeing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Climbing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ice hockey",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Figure skating",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Speed skating",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Alpine skiing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snowboarding",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Biathlon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Curling",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bobsled",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Luge",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skeleton",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Field hockey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Baseball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Softball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Karate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breaking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Track and field",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Football",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rugby sevens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ping pong",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canoe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kayak",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sport climbing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hockey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skiing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bobsleigh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breakdancing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Marathon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Decathlon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heptathlon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pole vault",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "High jump",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Long jump",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Triple jump",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shot put",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Discus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Javelin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hammer throw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hurdles",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Relay",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Synchronized swimming",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Artistic swimming",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhythmic gymnastics",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trampoline",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beach volleyball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mountain biking",
        tier: "rare",
        aliases: []
      },
      {
        answer: "BMX",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Road cycling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Track cycling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Modern pentathlon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shooting",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sport shooting",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Equestrian dressage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Show jumping",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eventing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canoe slalom",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canoe sprint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nordic combined",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cross country skiing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ski jumping",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freestyle skiing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Short track",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice dance",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pairs skating",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowboarding halfpipe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Slopestyle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Big air",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "3x3 basketball",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Flag football",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "dogs",
    text: "Name a dog breed",
    answers: [
      {
        answer: "Labrador",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Poodle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beagle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bulldog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Boxer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Husky",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Corgi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dachshund",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pug",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Collie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dalmatian",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rottweiler",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chihuahua",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shiba Inu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Great Dane",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Greyhound",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Whippet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Akita",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mastiff",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Terrier",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spaniel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Retriever",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shepherd",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Doberman",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bernese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Maltese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Papillon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bloodhound",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Newfoundland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pointer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Golden Retriever",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "German Shepherd",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Border Collie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Australian Shepherd",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saint Bernard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Basset Hound",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chow Chow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shih Tzu",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boston Terrier",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Great Pyrenees",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Weimaraner",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vizsla",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Samoyed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cane Corso",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bull Terrier",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Labrador Retriever",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lab",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "English Bulldog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "French Bulldog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Frenchie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Siberian Husky",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pembroke Welsh Corgi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wiener dog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shiba",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Doberman Pinscher",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bernese Mountain Dog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Golden",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aussie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Basset",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pit Bull",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pitbull",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "American Pit Bull Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Staffordshire Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yorkshire Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yorkie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cavalier King Charles Spaniel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cocker Spaniel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Springer Spaniel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Irish Setter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "English Setter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brittany",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jack Russell",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jack Russell Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Westie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "West Highland White Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scottish Terrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scottie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Airedale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bullmastiff",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leonberger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rhodesian Ridgeback",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Afghan Hound",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saluki",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Basenji",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shar Pei",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shar-Pei",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pomeranian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Havanese",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bichon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bichon Frise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coton de Tulear",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Italian Greyhound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Borzoi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Irish Wolfhound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scottish Deerhound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coonhound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bluetick",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Redbone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plott Hound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Australian Cattle Dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue Heeler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cattle Dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shetland Sheepdog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sheltie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Old English Sheepdog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belgian Malinois",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Malinois",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dutch Shepherd",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anatolian Shepherd",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kangal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Komondor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kuvasz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Landseer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Greater Swiss Mountain Dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Entlebucher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Appenzeller",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dogo Argentino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dogue de Bordeaux",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neapolitan Mastiff",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Miniature Bull Terrier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "American Bulldog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Olde English Bulldogge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Keeshond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Schipperke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Finnish Spitz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Norwegian Elkhound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pharaoh Hound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ibizan Hound",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cirneco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Portuguese Water Dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spanish Water Dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Irish Water Spaniel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boykin Spaniel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chesapeake Bay Retriever",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flat Coated Retriever",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curly Coated Retriever",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nova Scotia Duck Tolling Retriever",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toller",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Labradoodle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goldendoodle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cockapoo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Morkie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maltipoo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pomsky",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mutt",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Mixed breed",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Mixed-breed",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "pasta",
    text: "Name a type of pasta",
    answers: [
      {
        answer: "Spaghetti",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Penne",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fettuccine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rigatoni",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Linguine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Macaroni",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Farfalle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ravioli",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lasagna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rotini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orzo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fusilli",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Angel hair",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ziti",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gnocchi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tortellini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cannelloni",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tagliatelle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bucatini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orecchiette",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cavatappi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manicotti",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pappardelle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vermicelli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ditalini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Campanelle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gemelli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Radiatori",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Conchiglie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capellini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mafaldine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Paccheri",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Strozzapreti",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tortiglioni",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Acini di pepe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cavatelli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Garganelli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mezze maniche",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tonnarelli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Agnolotti",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fettuccini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Linguini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bow tie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bowtie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lasagne",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shells",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mostaccioli",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rotelle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wheels",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wagon wheels",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Egg noodles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rice noodles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Soba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Udon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ramen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lo mein",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chow mein",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Glass noodles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vermicelli rice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spaetzle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ricotta gnocchi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Potato gnocchi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tortelloni",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cappelletti",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sacchettini",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fiori",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mafalde",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trenette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bavette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pici",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bigoli",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spaghetti alla chitarra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maltagliati",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quadretti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stelline",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pastina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alphabet pasta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ditali",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tubetti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mezzi rigatoni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Penne rigate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Penne lisce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cellentani",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Torchio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gigli",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Creste di gallo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lanterne",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lumache",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snails",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pipe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eliche",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fusilli bucati",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Casarecce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trofie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lorighittas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Malloreddus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fregola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Strascinati",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capunti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maccheroni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maccheroni alla chitarra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lasagnette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tagliolini",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tajarin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pizzoccheri",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Testaroli",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Corzetti",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Crosets",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "vegetables",
    text: "Name a vegetable",
    answers: [
      {
        answer: "Carrot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Broccoli",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spinach",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Potato",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Onion",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tomato",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cucumber",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lettuce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Celery",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Corn",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bean",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cabbage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cauliflower",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zucchini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eggplant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Asparagus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kale",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Radish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Squash",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pumpkin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Artichoke",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leek",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garlic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mushroom",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brussels sprout",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sweet potato",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Turnip",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Parsnip",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Okra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bok choy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arugula",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Collard greens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Swiss chard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fennel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shallot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scallion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yam",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rutabaga",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kohlrabi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Watercress",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Endive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Radicchio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carrots",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Potatoes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Onions",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tomatoes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Peppers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bell pepper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beans",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Green beans",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aubergine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beets",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beetroot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mushrooms",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brussels sprouts",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweet potatoes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pak choi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rocket",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Collards",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green onion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spring onion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Broccolini",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Broccoli rabe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rapini",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Romanesco",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Napa cabbage",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Savoy cabbage",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red cabbage",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Choy sum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gai lan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mustard greens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Turnip greens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beet greens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dandelion greens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mizuna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tatsoi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Water spinach",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snow pea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snap pea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sugar snap pea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Edamame",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lima bean",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kidney bean",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black bean",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pinto bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chickpea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Garbanzo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lentil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lentils",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Navy bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cannellini",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fava bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butter bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wax bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "String bean",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Haricot vert",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Acorn squash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butternut squash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spaghetti squash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Delicata",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kabocha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pattypan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yellow squash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Summer squash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crookneck",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chayote",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jicama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Daikon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horseradish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ginger",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turmeric",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Galangal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lotus root",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bamboo shoot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water chestnut",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cassava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yuca",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plantain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breadfruit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nopales",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cactus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Purslane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sorrel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chive",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chives",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ramp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ramps",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Celeriac",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Celery root",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parsley root",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salsify",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jerusalem artichoke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sunchoke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Swede",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Watermelon radish",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "French breakfast radish",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "fruits",
    text: "Name a fruit",
    answers: [
      {
        answer: "Apple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Banana",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orange",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grape",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Strawberry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blueberry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mango",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pineapple",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peach",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cherry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Watermelon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lemon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lime",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kiwi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Plum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Apricot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Raspberry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blackberry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cantaloupe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Honeydew",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Papaya",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Guava",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fig",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Date",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pomegranate",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coconut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grapefruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cranberry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Passion fruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nectarine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tangerine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clementine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Persimmon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dragon fruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lychee",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Starfruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jackfruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Plantain",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kumquat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gooseberry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mulberry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boysenberry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Currant",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Avocado",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grapes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Strawberries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Blueberries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cherries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kiwifruit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Raspberries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Blackberries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dates",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cranberries",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pitaya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Litchi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carambola",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red currant",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black currant",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tomato",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Olive",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Durian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rambutan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mangosteen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Longan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Loquat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Quince",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pomelo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ugli fruit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tangelo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mandarin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Satsuma",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blood orange",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meyer lemon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Key lime",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yuzu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buddha hand",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Finger lime",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cactus pear",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Prickly pear",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dragonfruit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Passionfruit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Star fruit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horned melon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kiwano",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Feijoa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pineapple guava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cherimoya",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Custard apple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Soursop",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guanabana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breadfruit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ackee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sapodilla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sapote",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mamey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canistel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jabuticaba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Acerola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Camu camu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goji",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goji berry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elderberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Huckleberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marionberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loganberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dewberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cloudberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salmonberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thimbleberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Serviceberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Juneberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cape gooseberry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ground cherry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Physalis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tamarind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jujube",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Date palm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Medlar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pawpaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mayhaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asian pear",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bosc pear",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bartlett pear",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anjou pear",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honeycrisp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Granny Smith",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fuji apple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gala apple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pink Lady",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Casaba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crenshaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Galia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canary melon",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Santa Claus melon",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Seedless watermelon",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "farm",
    text: "Name a farm animal",
    answers: [
      {
        answer: "Cow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pig",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Horse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sheep",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chicken",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Duck",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turkey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Donkey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Llama",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alpaca",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rabbit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rooster",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ox",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mule",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Calf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lamb",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pony",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bull",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Steer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ewe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Colt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Foal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chick",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Duckling",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guinea fowl",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Peafowl",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water buffalo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Highland cow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Billy goat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nanny goat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Barn cat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Farm dog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guinea pig",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cows",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pigs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Horses",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Goats",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chickens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ducks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Turkeys",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Geese",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Donkeys",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Llamas",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alpacas",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rabbits",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oxen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Peacock",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buffalo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Piglet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heifer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gelding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mare",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stallion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Filly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yearling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Billy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nanny",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wether",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Drake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gosling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Poult",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pullet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cockerel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Broiler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Layer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bantam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silkie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhode Island Red",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leghorn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hereford",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Holstein",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jersey cow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guernsey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brown Swiss",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charolais",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brahman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Longhorn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas Longhorn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Highland cattle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dexter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belted Galloway",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zebu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carabao",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Camel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dromedary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bactrian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reindeer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caribou",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Deer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ostrich",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Emu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pheasant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Partridge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pigeon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dove",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honeybee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bees",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silkworm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Working dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Border Collie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cattle dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barn owl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barn swallow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mouse",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Rat",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ferret",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "zoo",
    text: "Name a zoo animal",
    answers: [
      {
        answer: "Lion",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tiger",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elephant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Giraffe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zebra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monkey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gorilla",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Panda",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kangaroo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Penguin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hippo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rhino",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leopard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cheetah",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wolf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Camel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flamingo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Koala",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Otter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Seal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Walrus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hyena",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jaguar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orangutan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lemur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Meerkat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sloth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peacock",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crocodile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Polar bear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Red panda",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chimpanzee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snow leopard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Okapi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tapir",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Anteater",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Warthog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gazelle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bison",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Moose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alligator",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Toucan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hornbill",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sea lion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Giant panda",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hippopotamus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhinoceros",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chimp",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grizzly",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grizzly bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Black bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brown bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sun bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spectacled bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Panda bear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clouded leopard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Amur leopard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Siberian tiger",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bengal tiger",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "White tiger",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lioness",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cougar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mountain lion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Puma",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lynx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bobcat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Serval",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Caracal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ocelot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Panther",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Black panther",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spotted hyena",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "African wild dog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dingo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fox",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arctic fox",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fennec fox",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red fox",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coyote",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jackal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Maned wolf",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Raccoon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coati",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kinkajou",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Binturong",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Civet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mongoose",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hyrax",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aardvark",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pangolin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Armadillo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Two toed sloth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Three toed sloth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tamandua",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capybara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Porcupine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hedgehog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beaver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sea otter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "River otter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harbor seal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Elephant seal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fur seal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Manatee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dugong",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dolphin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Orca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Killer whale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beluga",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Narwhal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Whale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blue whale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Humpback",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shark",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stingray",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Manta ray",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Octopus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Squid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jellyfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sea turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Komodo dragon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iguana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chameleon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gecko",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Python",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cobra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anaconda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Caiman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gharial",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pelican",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stork",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Egret",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ibis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spoonbill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Emperor penguin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puffin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Albatross",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ostrich",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Emu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cassowary",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rhea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kiwi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Macaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parrot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cockatoo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pheasant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eagle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hawk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Owl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vulture",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Condor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Falcon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kookaburra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kingfisher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hummingbird",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wildebeest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gnu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Impala",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Springbok",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kudu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oryx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Addax",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Waterbuck",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nyala",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bongo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sable antelope",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gemsbok",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dik dik",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Klipspringer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gerenuk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Buffalo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cape buffalo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Musk ox",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caribou",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reindeer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Deer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pronghorn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ibex",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Markhor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bighorn sheep",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mountain goat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chamois",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tahr",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dromedary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bactrian camel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Llama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alpaca",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guanaco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vicuña",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vicuna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Donkey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "African elephant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asian elephant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peccary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wild boar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Babirusa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wallaby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wombat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tasmanian devil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Platypus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Echidna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quokka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Numbat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bilby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sugar glider",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Opossum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Possum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baboon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mandrill",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Macaque",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capuchin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spider monkey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Howler monkey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Squirrel monkey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marmoset",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tamarin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ring tailed lemur",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sifaka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aye aye",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tarsier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loris",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bushbaby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gibbon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Siamang",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Bonobo",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Colobus",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "appliances",
    text: "Name a kitchen appliance",
    answers: [
      {
        answer: "Oven",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stove",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Microwave",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Refrigerator",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Toaster",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blender",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mixer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dishwasher",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Freezer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kettle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coffee maker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Air fryer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Slow cooker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Food processor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rice cooker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grill",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Waffle iron",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Juicer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garbage disposal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Range hood",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ice maker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Toaster oven",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Immersion blender",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pressure cooker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bread machine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stand mixer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hand mixer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Espresso machine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Electric kettle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Deep fryer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Griddle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Panini press",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dehydrator",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sous vide",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wine fridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Trash compactor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Induction cooktop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Meat slicer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ice cream maker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Popcorn maker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coffee machine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crock pot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crockpot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Disposal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hood",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stick blender",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Instant Pot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wine cooler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cooktop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hot plate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hotplate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electric skillet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wok",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sandwich press",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "George Foreman grill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indoor grill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electric grill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rotisserie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Convection oven",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wall oven",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Double oven",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Range",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gas range",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electric range",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cooker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Steamer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rice steamer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vegetable steamer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electric steamer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yogurt maker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ice shaver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snow cone machine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Soda maker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "SodaStream",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Water filter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water dispenser",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beverage fridge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mini fridge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chest freezer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Upright freezer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Warming drawer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plate warmer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Food warmer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chafing dish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tea kettle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Milk frother",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coffee grinder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burr grinder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spice grinder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Can opener",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Electric can opener",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Knife sharpener",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vacuum sealer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Food saver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitchen scale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Timer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Meat thermometer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Electric knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hand blender",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chopper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Food chopper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mandoline",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spiralizer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pasta maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice cream machine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gelato maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cotton candy machine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crepe maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Donut maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pizzelle maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Panini maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quesadilla maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breakfast sandwich maker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg cooker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg boiler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hot dog roller",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Popcorn popper",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Air popcorn popper",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "weather",
    text: "Name a kind of weather",
    answers: [
      {
        answer: "Rain",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wind",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hail",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sleet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thunderstorm",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lightning",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sunshine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clouds",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Storm",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hurricane",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tornado",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blizzard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Drizzle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Frost",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Heat wave",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Breeze",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mist",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cyclone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monsoon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Overcast",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Freezing rain",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Downpour",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Flurry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Squall",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gale",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whiteout",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cold snap",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thunder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shower",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sunny",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cloudy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Windy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Icy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Graupel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Waterspout",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dust storm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hailstorm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thunder storm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heatwave",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Flurries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Showers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rainstorm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snowstorm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ice storm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sandstorm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Haboob",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Derecho",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Microburst",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Typhoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tropical storm",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tropical depression",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nor easter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nor'easter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lake effect snow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black ice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hoarfrost",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rime",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dew",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Humidity",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Humid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Muggy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dry",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Drought",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cold",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Freeze",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Freezing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chinook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Santa Ana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trade wind",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jet stream",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gust",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crosswind",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Headwind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tailwind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whirlwind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dust devil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fire whirl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fog bank",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Haze",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brume",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scotch mist",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sea smoke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blowing snow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Powder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snow flurry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snow shower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice pellets",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freezing drizzle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Virga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cloudburst",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sunshower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sun shower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Foggy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rainy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stormy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breezy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clear",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fair",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Partly cloudy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Partly sunny",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mostly cloudy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mostly sunny",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gloomy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dreary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scorching",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sweltering",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Balmy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mild",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chilly",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frigid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crisp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nippy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Damp",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wet",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Slick",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "shapes",
    text: "Name a geometric shape",
    answers: [
      {
        answer: "Circle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Square",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Triangle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rectangle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oval",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pentagon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hexagon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Octagon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Diamond",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Star",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cube",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sphere",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cylinder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pyramid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trapezoid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parallelogram",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rhombus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Semicircle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ellipse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crescent",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prism",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Torus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heptagon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nonagon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Decagon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Trapezium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Annulus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tetrahedron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Octahedron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dodecahedron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Icosahedron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hemisphere",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cuboid",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scalene triangle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Isosceles triangle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Equilateral triangle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Right triangle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sector",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rectangular prism",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Segment",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Arc",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ring",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heart",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cross",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Arrow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Parabola",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hyperbola",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spiral",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Helix",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dodecagon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hendecagon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Undecagon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rhomboid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Deltoid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Quadrilateral",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polygon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polyhedron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triangular prism",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pentagonal prism",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hexagonal prism",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Square pyramid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triangular pyramid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ellipsoid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spheroid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ovoid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capsule",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mobius strip",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Klein bottle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frustum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spherical cap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wedge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bipyramid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Antiprism",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Geodesic dome",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Disk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Disc",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lune",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lens",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reuleaux triangle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Squircle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Superellipse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Astroid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cardioid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemniscate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rose",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sine wave",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wave",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zigzag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chevron",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Arrowhead",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Star of David",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pentagram",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hexagram",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Minus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Equals",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Infinity",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Line",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ray",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Point",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plane",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Hypercube",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Tesseract",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "languages",
    text: "Name a programming language",
    answers: [
      {
        answer: "Python",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "JavaScript",
        tier: "plankton",
        aliases: [
          "js"
        ]
      },
      {
        answer: "Java",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "C",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "C++",
        tier: "plankton",
        aliases: [
          "cpp",
          "c plus plus"
        ]
      },
      {
        answer: "C#",
        tier: "plankton",
        aliases: [
          "csharp",
          "c sharp"
        ]
      },
      {
        answer: "Ruby",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Go",
        tier: "plankton",
        aliases: [
          "golang"
        ]
      },
      {
        answer: "Rust",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swift",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kotlin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "PHP",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "TypeScript",
        tier: "plankton",
        aliases: [
          "ts"
        ]
      },
      {
        answer: "SQL",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "R",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Perl",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scala",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lua",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Haskell",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elixir",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dart",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "MATLAB",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Julia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fortran",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "COBOL",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lisp",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Assembly",
        tier: "tooclever",
        aliases: [
          "asm"
        ]
      },
      {
        answer: "Bash",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Objective-C",
        tier: "tooclever",
        aliases: [
          "objc",
          "objective c"
        ]
      },
      {
        answer: "Scratch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "F#",
        tier: "tooclever",
        aliases: [
          "fsharp",
          "f sharp"
        ]
      },
      {
        answer: "Visual Basic",
        tier: "tooclever",
        aliases: [
          "vb",
          "vb.net"
        ]
      },
      {
        answer: "Groovy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clojure",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Erlang",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prolog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scheme",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pascal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Delphi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ada",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Solidity",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zig",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nim",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crystal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "OCaml",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Reason",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Elm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "PureScript",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "CoffeeScript",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "LiveScript",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jython",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "IronPython",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cython",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mojo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carbon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "V",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Odin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hare",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gleam",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roc",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Unison",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Idris",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Agda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coq",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lean",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Isabelle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Racket",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Common Lisp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Emacs Lisp",
        tier: "schooler",
        aliases: [
          "elisp"
        ]
      },
      {
        answer: "ClojureScript",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Raku",
        tier: "schooler",
        aliases: [
          "perl 6"
        ]
      },
      {
        answer: "Tcl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Awk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "PowerShell",
        tier: "schooler",
        aliases: [
          "powershell",
          "pwsh"
        ]
      },
      {
        answer: "Batch",
        tier: "schooler",
        aliases: [
          "bat",
          "cmd"
        ]
      },
      {
        answer: "VBScript",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "AppleScript",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "AutoHotkey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Octave",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scilab",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mathematica",
        tier: "schooler",
        aliases: [
          "wolfram"
        ]
      },
      {
        answer: "SAS",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "SPSS",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stata",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "LabVIEW",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Verilog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "VHDL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "SystemVerilog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "CUDA",
        tier: "rare",
        aliases: []
      },
      {
        answer: "OpenCL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "GLSL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "HLSL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "WGSL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vyper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Move",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cadence",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cairo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Motoko",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clarity",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plutus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Michelson",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Datalog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "SPARQL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cypher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gremlin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "APL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "J",
        tier: "rare",
        aliases: []
      },
      {
        answer: "K",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Q",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Forth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Factor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "PostScript",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Logo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smalltalk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Self",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Io",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fancy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pike",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eiffel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oberon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Modula",
        tier: "rare",
        aliases: [
          "modula-2",
          "modula 2"
        ]
      },
      {
        answer: "Algol",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Simula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "BCPL",
        tier: "rare",
        aliases: []
      },
      {
        answer: "B",
        tier: "rare",
        aliases: []
      },
      {
        answer: "PL/I",
        tier: "rare",
        aliases: [
          "pli"
        ]
      },
      {
        answer: "RPG",
        tier: "rare",
        aliases: []
      },
      {
        answer: "ABAP",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Apex",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hacklang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "ReasonML",
        tier: "rare",
        aliases: []
      },
      {
        answer: "ReScript",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Futhark",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chapel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "X10",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Fortress",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ceylon",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "shakespeare",
    text: "Name a Shakespeare play",
    answers: [
      {
        answer: "Hamlet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Macbeth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Othello",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King Lear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Romeo and Juliet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Julius Caesar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "The Tempest",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Twelfth Night",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "A Midsummer Night's Dream",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Much Ado About Nothing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "As You Like It",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "The Merchant of Venice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Henry V",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Richard III",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Antony and Cleopatra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coriolanus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Comedy of Errors",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Measure for Measure",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Winter's Tale",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cymbeline",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Titus Andronicus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Love's Labour's Lost",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Taming of the Shrew",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "All's Well That Ends Well",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Henry IV",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Henry VI",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Richard II",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "King John",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Henry VIII",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pericles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Two Gentlemen of Verona",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Troilus and Cressida",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Timon of Athens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Merry Wives of Windsor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Two Noble Kinsmen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Edward III",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sir Thomas More",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cardenio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Midsummer Night's Dream",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Merchant of Venice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry the Fifth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Comedy of Errors",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Winter's Tale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Love's Labor's Lost",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taming of the Shrew",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry IV Part 1",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry IV Part 2",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry VI Part 1",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry VI Part 2",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Henry VI Part 3",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Two Gentlemen of Verona",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Merry Wives of Windsor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Two Noble Kinsmen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Venus and Adonis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Rape of Lucrece",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Sonnets",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Shakespeare sonnets",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "dance",
    text: "Name a dance style",
    answers: [
      {
        answer: "Ballet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hip hop",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Salsa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tango",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Waltz",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jazz",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tap",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Breakdance",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Contemporary",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ballroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flamenco",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Foxtrot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cha cha",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rumba",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Samba",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Merengue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Line dance",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Square dance",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Irish dance",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Belly dance",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Krump",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "House",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vogue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Polka",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Disco",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hula",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jive",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Quickstep",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paso doble",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Charleston",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lindy hop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bachata",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kizomba",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capoeira",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kathak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bharatanatyam",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Haka",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Morris dance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Contra dance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hip-hop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Breaking",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cha-cha",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Krumping",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Voguing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Contra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Swing dance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "East coast swing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "West coast swing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lindy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Balboa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shag",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carolina shag",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Collegiate shag",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jitterbug",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boogie woogie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rock and roll",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Twist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mashed potato",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hand jive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hustle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bus stop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Electric slide",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cupid shuffle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cha cha slide",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Macarena",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "YMCA",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thriller",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dougie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nae nae",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Floss",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dab",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Moonwalk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Robot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Popping",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Locking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wacking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Waacking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Turfing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Litefeet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jersey club",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dancehall",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Reggae",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Soca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kuduro",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Azonto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gwara gwara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shaku shaku",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Zanku",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coupé-décalé",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ndombolo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Soukous",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Makossa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Highlife",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Afrobeats",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amapiano",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gqom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pantsula",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gumboot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indlamu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Isicathamiya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toyi toyi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ori tahiti",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tahitian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kathakali",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Odissi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kuchipudi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Manipuri",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mohiniyattam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sattriya",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lavani",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Garba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dandiya",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bhangra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Giddha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bihu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kalbelia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ghoomar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chhau",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yakshagana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Theyam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kabuki",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Noh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butoh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bon odori",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Awa odori",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Korean fan dance",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Buchaechum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ganggangsullae",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lion dance",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dragon dance",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sevillanas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fandango",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jota",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sardana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tarantella",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mazurka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Czardas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Csárdás",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hora",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kolo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Syrtos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hasapiko",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zeibekiko",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dabke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Debka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raqs sharqi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baladi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Khaleeji",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mambo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bolero",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pagode",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Forró",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Axé",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maracatu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frevo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Milonga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Candombe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cueca",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marinera",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cumbia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vallenato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plena",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bomba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Son",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Danzón",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Cha cha cha",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "cards",
    text: "Name a card game",
    answers: [
      {
        answer: "Poker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blackjack",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bridge",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Solitaire",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Go Fish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crazy Eights",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hearts",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rummy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gin rummy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Uno",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "War",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Old Maid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Canasta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Euchre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pinochle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Baccarat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Speed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Egyptian Ratscrew",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "President",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Golf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Memory",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Slapjack",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snap",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Texas hold em",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Omaha",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stud",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cribbage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Klondike",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spider",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "FreeCell",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Palace",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bullshit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spoons",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kemps",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pitch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cassino",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oh hell",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "21",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Patience",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crazy 8s",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Egyptian Rat Screw",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "ERS",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Concentration",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slap jack",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Texas hold'em",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hold em",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hold'em",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seven card stud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Free Cell",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cheat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "I doubt it",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Casino",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oh Pshaw",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Contract bridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Duplicate bridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rubber bridge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Samba",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hand and foot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hand & Foot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Phase 10",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skip-Bo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skip Bo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skipbo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mau Mau",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Switch",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Authors",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Happy families",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Donkey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pig",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "B.S.",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "BS",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Asshole",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capitalism",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dalmuti",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Great Dalmuti",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tichu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Haggis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dou Dizhu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fight the Landlord",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Big Two",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pusoy Dos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Zheng Shangyou",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sheng Ji",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tractor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wizard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bid Euchre",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hasenpfeffer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sheepshead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Schafkopf",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Doppelkopf",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bezique",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belote",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Klaberjass",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clabber",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sixty-six",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Schnapsen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mariage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Twenty-eight",
        tier: "rare",
        aliases: []
      },
      {
        answer: "29",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Callbreak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Court piece",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mendicot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Teen patti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flash",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Indian poker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Three card poker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caribbean stud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pai gow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pai gow poker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Punto banco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chemin de fer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spanish 21",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pontoon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vingt-et-un",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Casino war",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Let it ride",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mississippi stud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ultimate Texas Holdem",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crazy pineapple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pineapple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Omaha hi-lo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Razz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Draw poker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Five card draw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas holdem",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pot limit Omaha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Badugi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "2-7 triple draw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chinese poker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Open face Chinese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pusoy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capsa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Durak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Preferans",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Preference",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Briscola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tressette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scopa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Escoba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Truco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sueca",
        tier: "rare",
        aliases: []
      },
      {
        answer: "King",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barbu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black lady",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black Maria",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Cancellation hearts",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Omnibus hearts",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "organs",
    text: "Name a human organ",
    answers: [
      {
        answer: "Heart",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brain",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lung",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Liver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kidney",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stomach",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pancreas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spleen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bladder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Intestine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gallbladder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thyroid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Esophagus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Appendix",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Uterus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ovary",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Prostate",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tongue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Diaphragm",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Colon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thymus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tonsil",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bone marrow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eye",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Small intestine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Large intestine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pituitary",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Adrenal gland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ureter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Urethra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Trachea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bronchus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Larynx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pharynx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Testis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Placenta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Retina",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cornea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eardrum",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lungs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kidneys",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Intestines",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gall bladder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oesophagus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Womb",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ovaries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tonsils",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marrow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eyes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pituitary gland",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Adrenal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Windpipe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bronchi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Voice box",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Throat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Testicle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Testes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tympanic membrane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nose",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ear",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ears",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mouth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gums",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Teeth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tooth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Salivary gland",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Parotid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pineal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pineal gland",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hypothalamus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cerebellum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cerebrum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brainstem",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spinal cord",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nerve",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nerves",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Muscle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cartilage",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tendon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ligament",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vein",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Artery",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capillary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lymph node",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lymph nodes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adenoid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adenoids",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sinus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sinuses",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nasal cavity",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Epiglottis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vocal cord",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vocal cords",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bronchiole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alveoli",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pleura",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pericardium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aorta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vena cava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Atrium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ventricle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Valve",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Heart valve",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Duodenum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jejunum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ileum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cecum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rectum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bowel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gut",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bile duct",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pancreatic duct",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fallopian tube",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fallopian tubes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cervix",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vagina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vulva",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Penis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scrotum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Epididymis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vas deferens",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seminal vesicle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mammary gland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breast",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Umbilical cord",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Amnion",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Chorion",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "birds",
    text: "Name a bird",
    answers: [
      {
        answer: "Robin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sparrow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eagle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hawk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Owl",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Raven",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pigeon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dove",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Duck",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chicken",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turkey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peacock",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flamingo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Penguin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ostrich",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Emu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parrot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Macaw",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cockatoo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Canary",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Finch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cardinal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Blue jay",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jay",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Woodpecker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hummingbird",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kingfisher",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pelican",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stork",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crane",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ibis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seagull",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gull",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Albatross",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Puffin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Toucan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hornbill",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kiwi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cassowary",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Falcon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kestrel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Osprey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vulture",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Condor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buzzard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Magpie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Starling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blackbird",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thrush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wren",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swallow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swift",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Martin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nuthatch",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chickadee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Titmouse",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Warbler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oriole",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tanager",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grosbeak",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bunting",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meadowlark",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mockingbird",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Catbird",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thrasher",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roadrunner",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cuckoo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nightingale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lark",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pheasant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Partridge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grouse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ptarmigan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Prairie chicken",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guinea fowl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peafowl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lovebird",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Budgie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Budgerigar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cockatiel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parakeet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lorikeet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "toucanet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Motmot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hoopoe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bee-eater",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roller",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kookaburra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sapsucker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flicker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nighthawk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whip-poor-will",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nightjar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sunbird",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honeycreeper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Myna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cowbird",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grackle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bobolink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Junco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Towhee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goldfinch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crossbill",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Siskin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Redpoll",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pyrrhuloxia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nutcracker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jackdaw",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Rook",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Chough",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "fish",
    text: "Name a fish",
    answers: [
      {
        answer: "Salmon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tuna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trout",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bass",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cod",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Halibut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flounder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sole",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mahi mahi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swordfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Marlin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shark",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goldfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Betta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Guppy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tetra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Angelfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clownfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Catfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carp",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pike",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Walleye",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Perch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bluegill",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sunfish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crappie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Muskie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Muskellunge",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sturgeon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Paddlefish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Herring",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sardine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anchovy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mackerel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snapper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grouper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tilapia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Haddock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pollock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Monkfish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rockfish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lingcod",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Barracuda",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tarpon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bonefish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Permit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snook",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Redfish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red drum",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Black drum",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sheepshead",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pompano",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Amberjack",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wahoo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kingfish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mahi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dorado",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sailfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spearfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bluefin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yellowfin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Albacore",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skipjack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ahi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sashimi tuna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rainbow trout",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brown trout",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brook trout",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lake trout",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Steelhead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Char",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Arctic char",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grayling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Whitefish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cisco",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Smelt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alewife",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Menhaden",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mullet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Milkfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Barramundi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Murray cod",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lungfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coelacanth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seahorse",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pipefish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pufferfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puffer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lionfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stonefish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scorpionfish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triggerfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parrotfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Surgeonfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue tang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butterflyfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Damselfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wrasse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blenny",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Filefish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boxfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cowfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Porcupinefish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ocean sunfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ray",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stingray",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Manta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Skate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sawfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guitarfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lamprey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hagfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bowfin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Piranha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Arowana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oscar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Discus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cichlid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Molly",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Platy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Swordtail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neon tetra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cardinal tetra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rasbora",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Danio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zebra danio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barb",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tiger barb",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Corydoras",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pleco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plecostomus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loach",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kuhli loach",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rainbowfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Killifish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gourami",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paradise fish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Siamese fighting fish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Betta fish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Koi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Comet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oranda",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ranchu",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Telescope fish",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "insects",
    text: "Name an insect",
    answers: [
      {
        answer: "Ant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wasp",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hornet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yellowjacket",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Butterfly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Moth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beetle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ladybug",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ladybird",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Housefly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mosquito",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gnat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Midge",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fruit fly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dragonfly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Damselfly",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grasshopper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cricket",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Katydid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Locust",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cicada",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aphid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Termite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cockroach",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Roach",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Flea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Louse",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mantis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Praying mantis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Walking stick",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stick insect",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Leaf insect",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Earwig",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Silverfish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Firefly",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lightning bug",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "June bug",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "June beetle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scarab",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dung beetle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stag beetle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhinoceros beetle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Weevil",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boll weevil",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carpet beetle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mealworm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Caterpillar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Inchworm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Silkworm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Monarch",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swallowtail",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Painted lady",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cabbage white",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sphinx moth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hawk moth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Luna moth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Atlas moth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Clothes moth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Honeybee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bumblebee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carpenter bee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mason bee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweat bee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mining bee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leafcutter bee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paper wasp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mud dauber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Potter wasp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ichneumon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sawfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lacewing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Antlion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dobsonfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mayfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stonefly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Caddisfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snakefly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scorpionfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hangingfly",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bedbug",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kissing bug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Assassin bug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stink bug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shield bug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leafhopper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Planthopper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Treehopper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spittlebug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scale insect",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mealybug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whitefly",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thrips",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Booklouse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barklouse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Psocid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Webspinner",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zorapteran",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angel insect",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Heelwalker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mantophasmid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grylloblattid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice crawler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rock crawler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Walkingstick",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mantid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angelwing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Click beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fire beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blister beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Soldier beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Glowworm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Darkling beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flour beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grain beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dermestid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chafer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Japanese beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Colorado potato beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lady beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ground beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tiger beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Diving beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whirligig",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rove beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carrion beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burying beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bess beetle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Longhorn beetle",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Leaf beetle",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Flea beetle",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "flowers",
    text: "Name a flower",
    answers: [
      {
        answer: "Rose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tulip",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Daisy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sunflower",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lily",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orchid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Daffodil",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Iris",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Violet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pansy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carnation",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chrysanthemum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peony",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hydrangea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lavender",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lilac",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Magnolia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Poppy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Marigold",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zinnia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cosmos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dahlia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aster",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snapdragon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Foxglove",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hollyhock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hibiscus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jasmine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gardenia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Camellia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Azalea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhododendron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wisteria",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Honeysuckle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Morning glory",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Petunia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Begonia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Impatiens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Geranium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fuchsia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lotus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water lily",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bluebell",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bluebells",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crocus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snowdrop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hyacinth",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anemone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ranunculus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Buttercup",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clover",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dandelion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Forget-me-not",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Baby's breath",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Babys breath",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweet pea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweetpea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lupin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lupine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Delphinium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Larkspur",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Columbine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bleeding heart",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hosta",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Astilbe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coneflower",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Echinacea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black-eyed Susan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rudbeckia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Goldenrod",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yarrow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Queen Anne's lace",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Queen annes lace",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wildflower",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bluebonnet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indian paintbrush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fireweed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Primrose",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Primula",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cyclamen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "African violet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Peace lily",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calla lily",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calla",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lily of the valley",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tiger lily",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Daylily",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bird of paradise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Protea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banksia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Waratah",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kangaroo paw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frangipani",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plumeria",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bougainvillea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oleander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Passionflower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Passion flower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moonflower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Four o'clock",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nasturtium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Calendula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pot marigold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chamomile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cornflower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bachelor button",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sweet william",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stock",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Statice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sea lavender",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Strawflower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Celosia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Amaranth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cockscomb",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salvia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sage flower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Penstemon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beardtongue",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cleome",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spider flower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nigella",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Love-in-a-mist",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scabiosa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pincushion flower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eryngium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sea holly",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Globe thistle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Allium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ornamental onion",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Agapanthus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lily of the Nile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crocosmia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Montbretia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gladiolus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gladiola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freesia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jonquil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Narcissus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paperwhite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Amaryllis",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Hippeastrum",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Clivia",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "countries",
    text: "Name a country",
    answers: [
      {
        answer: "United States",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "USA",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "US",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "America",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Canada",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mexico",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brazil",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Argentina",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peru",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Colombia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Venezuela",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ecuador",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bolivia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paraguay",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Uruguay",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Guyana",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Suriname",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "United Kingdom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "UK",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "England",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scotland",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wales",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ireland",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "France",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Germany",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Italy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spain",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Portugal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Netherlands",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Belgium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Switzerland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Austria",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sweden",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Norway",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Denmark",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Finland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iceland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Poland",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Czech Republic",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Czechia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slovakia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hungary",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Romania",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bulgaria",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Greece",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Turkey",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ukraine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Russia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Belarus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lithuania",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Latvia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Estonia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Croatia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Serbia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slovenia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bosnia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bosnia and Herzegovina",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Montenegro",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Albania",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "North Macedonia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Macedonia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kosovo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Moldova",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Luxembourg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Malta",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cyprus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "China",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Japan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "South Korea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Korea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "North Korea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "India",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pakistan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bangladesh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sri Lanka",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nepal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bhutan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Afghanistan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iran",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iraq",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saudi Arabia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Israel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jordan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lebanon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Syria",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yemen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Qatar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kuwait",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "United Arab Emirates",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "UAE",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Egypt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Morocco",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Algeria",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tunisia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Libya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sudan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ethiopia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kenya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tanzania",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Uganda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nigeria",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ghana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Senegal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ivory Coast",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cote d'Ivoire",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cameroon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "South Africa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zimbabwe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zambia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Botswana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Namibia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mozambique",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Madagascar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Australia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "New Zealand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fiji",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Papua New Guinea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Indonesia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Malaysia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Singapore",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thailand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vietnam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Philippines",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cambodia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Laos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Myanmar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mongolia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kazakhstan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uzbekistan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Georgia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Armenia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Azerbaijan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cuba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jamaica",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Haiti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dominican Republic",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Puerto Rico",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Costa Rica",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Panama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guatemala",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honduras",
        tier: "rare",
        aliases: []
      },
      {
        answer: "El Salvador",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nicaragua",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belize",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bahamas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barbados",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trinidad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trinidad and Tobago",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Greenland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taiwan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hong Kong",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palestine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vatican",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vatican City",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monaco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Liechtenstein",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Andorra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "San Marino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maldives",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seychelles",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mauritius",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brunei",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Timor-Leste",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "East Timor",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "cities",
    text: "Name a city",
    answers: [
      {
        answer: "New York",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Los Angeles",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chicago",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Houston",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Phoenix",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Philadelphia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "San Antonio",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "San Diego",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dallas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Austin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "San Jose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jacksonville",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fort Worth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Columbus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Charlotte",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Indianapolis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "San Francisco",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Seattle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Denver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Boston",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nashville",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Detroit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Portland",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Las Vegas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Miami",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Atlanta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Minneapolis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tampa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orlando",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Baltimore",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Washington",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Washington DC",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "London",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paris",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Berlin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Madrid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rome",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lisbon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Amsterdam",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brussels",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vienna",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prague",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Budapest",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Warsaw",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Athens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dublin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Edinburgh",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manchester",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Barcelona",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Milan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Venice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Florence",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Munich",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hamburg",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zurich",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Geneva",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stockholm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oslo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Copenhagen",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Helsinki",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Moscow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Istanbul",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tokyo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Osaka",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kyoto",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seoul",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beijing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shanghai",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hong Kong",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taipei",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bangkok",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Singapore",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jakarta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manila",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hanoi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ho Chi Minh City",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mumbai",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Delhi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "New Delhi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bangalore",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bengaluru",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kolkata",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chennai",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Karachi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lahore",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dhaka",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dubai",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Abu Dhabi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Doha",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Riyadh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jerusalem",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tel Aviv",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cairo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Casablanca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lagos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nairobi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Johannesburg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cape Town",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sydney",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Melbourne",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brisbane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Perth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Auckland",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wellington",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toronto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vancouver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Montreal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ottawa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mexico City",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Guadalajara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Havana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lima",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bogota",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Santiago",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buenos Aires",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sao Paulo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rio de Janeiro",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rio",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brasilia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Quito",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "La Paz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Montevideo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Reykjavik",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tallinn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Riga",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vilnius",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kyiv",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kiev",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Minsk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bucharest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sofia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belgrade",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zagreb",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sarajevo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tirana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Skopje",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ljubljana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bratislava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Luxembourg",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Valletta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nicosia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ankara",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tehran",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baghdad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kabul",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Islamabad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kathmandu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Colombo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yangon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Phnom Penh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vientiane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kuala Lumpur",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bandar Seri Begawan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ulaanbaatar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Astana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tashkent",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tbilisi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yerevan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baku",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Algiers",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tunis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tripoli",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Khartoum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Addis Ababa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kampala",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dar es Salaam",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Accra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dakar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Abidjan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kinshasa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Luanda",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Harare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lusaka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gaborone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Windhoek",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maputo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Antananarivo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honolulu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anchorage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salt Lake City",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kansas City",
        tier: "rare",
        aliases: []
      },
      {
        answer: "St Louis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Saint Louis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pittsburgh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cleveland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cincinnati",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Milwaukee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raleigh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Richmond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Louisville",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Memphis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oklahoma City",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tulsa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Omaha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Albuquerque",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tucson",
        tier: "rare",
        aliases: []
      },
      {
        answer: "El Paso",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sacramento",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oakland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "San Bernardino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Riverside",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fresno",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Long Beach",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mesa",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Virginia Beach",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Colorado Springs",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "jobs",
    text: "Name a job",
    answers: [
      {
        answer: "Teacher",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Doctor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nurse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lawyer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Engineer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scientist",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chef",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cook",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Baker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Farmer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pilot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Driver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Police officer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Police",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Firefighter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fireman",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Soldier",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sailor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dentist",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pharmacist",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Veterinarian",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Accountant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Banker",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cashier",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Waiter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Waitress",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Server",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bartender",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Barista",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Janitor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Custodian",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mechanic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Electrician",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Plumber",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carpenter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Welder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Painter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Artist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Musician",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Actor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Actress",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Singer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dancer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Writer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Author",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Journalist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Reporter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Photographer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Designer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Architect",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Programmer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Developer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Software engineer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Data scientist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Librarian",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Professor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Principal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coach",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Athlete",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Referee",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Judge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Politician",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mayor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "President",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Astronaut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Biologist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chemist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Physicist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mathematician",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Historian",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Psychologist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Therapist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Counselor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Social worker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paramedic",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "EMT",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Surgeon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pediatrician",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Optometrist",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chiropractor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Physical therapist",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hairdresser",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Barber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stylist",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tailor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seamstress",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Florist",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gardener",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Landscaper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mail carrier",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mailman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Delivery driver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Truck driver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bus driver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Taxi driver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Uber driver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flight attendant",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Air traffic controller",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Train conductor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Captain",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fisherman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fisher",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hunter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miner",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Logger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Construction worker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Builder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roofer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mason",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "HVAC technician",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Locksmith",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Security guard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Detective",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Translator",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Interpreter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tour guide",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Travel agent",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Real estate agent",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Realtor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salesperson",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marketer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Manager",
        tier: "rare",
        aliases: []
      },
      {
        answer: "CEO",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Secretary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Receptionist",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clerk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bookkeeper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Auditor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Consultant",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Analyst",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Researcher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lab technician",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nurse practitioner",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Midwife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caregiver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nanny",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Babysitter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Housekeeper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cleaner",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dishwasher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Line cook",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sous chef",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pastry chef",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sommelier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butcher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grocer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stock clerk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Warehouse worker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Forklift operator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Factory worker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Assembler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quality inspector",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Technician",
        tier: "rare",
        aliases: []
      },
      {
        answer: "IT support",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sysadmin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Network engineer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cybersecurity analyst",
        tier: "rare",
        aliases: []
      },
      {
        answer: "UX designer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Product manager",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Project manager",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scrum master",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Recruiter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "HR manager",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Editor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Publisher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Illustrator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Animator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Filmmaker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Director",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Producer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Screenwriter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Composer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Conductor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "DJ",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Comedian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Magician",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clown",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Model",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Influencer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Streamer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gamer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Personal trainer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yoga instructor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lifeguard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Park ranger",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zookeeper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Animal trainer",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Dog walker",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Pet groomer",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "clothes",
    text: "Name an item of clothing",
    answers: [
      {
        answer: "Shirt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "T-shirt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pants",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jeans",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shorts",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skirt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dress",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Suit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jacket",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sweater",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hoodie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sweatshirt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blouse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tank top",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Polo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vest",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cardigan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blazer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tuxedo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gown",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Robe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pajamas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "PJs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Underwear",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Briefs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boxers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Socks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stockings",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tights",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Leggings",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Joggers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sweatpants",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Overalls",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jumpsuit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Romper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kimono",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sari",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saree",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kilt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Poncho",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cape",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cloak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scarf",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Necktie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bow tie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Belt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Suspenders",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gloves",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mittens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cap",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beanie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beret",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fedora",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Helmet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crown",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Veil",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bonnet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shoes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sneakers",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boots",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sandals",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flip flops",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heels",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Loafers",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slippers",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Clogs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flats",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oxfords",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Moccasins",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cleats",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Uniform",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jersey",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swimsuit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bikini",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trunks",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wetsuit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Raincoat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Windbreaker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trench coat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peacoat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Overcoat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anorak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fleece",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thermal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Long johns",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Base layer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Apron",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lab coat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scrubs",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coveralls",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hi-vis vest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Life jacket",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tutu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leotard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Unitard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tunic",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dashiki",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hijab",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burqa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Niqab",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turban",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fez",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sombrero",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cowboy hat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baseball cap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snapback",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Visor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Headband",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Earmuffs",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Balaclava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ski mask",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bandana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kerchief",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pocket square",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cufflinks",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Watch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Glasses",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sunglasses",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Backpack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Purse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Handbag",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wallet",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Umbrella",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "vehicles",
    text: "Name a vehicle",
    answers: [
      {
        answer: "Car",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Truck",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Van",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "SUV",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Motorcycle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Motorbike",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scooter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Moped",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bicycle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bike",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tricycle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Unicycle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skateboard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Roller skates",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Train",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Subway",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Metro",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tram",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trolley",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Streetcar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monorail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taxi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cab",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Limousine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Limo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ambulance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fire truck",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fire engine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Police car",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tow truck",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Garbage truck",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dump truck",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cement mixer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bulldozer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Excavator",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crane",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Forklift",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tractor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Combine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "ATV",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Golf cart",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Go-kart",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Race car",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Formula 1",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jeep",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickup",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickup truck",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Minivan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Convertible",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sedan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hatchback",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coupe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wagon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Station wagon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crossover",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Camper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "RV",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Motorhome",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trailer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Semi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Semi truck",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eighteen wheeler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "18 wheeler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tank",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Humvee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ship",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sailboat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yacht",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canoe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kayak",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rowboat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raft",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ferry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cruise ship",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Submarine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jet ski",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Speedboat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tugboat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Catamaran",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hovercraft",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Airplane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Helicopter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Glider",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hot air balloon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blimp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zeppelin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rocket",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spaceship",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Space shuttle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Satellite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quadcopter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Segway",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hoverboard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Electric scooter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "E-bike",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rickshaw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tuk tuk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horse carriage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carriage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sled",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sleigh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowmobile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowplow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zamboni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice resurfacer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wheelchair",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stroller",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Shopping cart",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Handcart",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "sports",
    text: "Name a sport",
    answers: [
      {
        answer: "Soccer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Football",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basketball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Baseball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Softball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tennis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Golf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hockey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ice hockey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Field hockey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lacrosse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rugby",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cricket",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Volleyball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beach volleyball",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Badminton",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Table tennis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ping pong",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swimming",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Diving",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Surfing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skateboarding",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snowboarding",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skiing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skating",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Figure skating",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cycling",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Running",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Track",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marathon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Triathlon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boxing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wrestling",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "MMA",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Martial arts",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Karate",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Judo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taekwondo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fencing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Archery",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shooting",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gymnastics",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cheerleading",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rowing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Canoeing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kayaking",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sailing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water polo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Handball",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Polo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Equestrian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horse racing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rodeo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Climbing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rock climbing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bouldering",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hiking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mountaineering",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cross country",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Biathlon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Curling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bowling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Billiards",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pool",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Darts",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chess",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Esports",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ultimate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ultimate frisbee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Frisbee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Disc golf",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kickball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dodgeball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Squash",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Racquetball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickleball",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Padel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Croquet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bocce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horseshoes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cornhole",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shuffleboard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Air hockey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Foosball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Netball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Australian rules",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gaelic football",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hurling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kabaddi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sepak takraw",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sumo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kendo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aikido",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Capoeira",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Muay Thai",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kickboxing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brazilian jiu jitsu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jiu jitsu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sambo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Krav maga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parkour",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freerunning",
        tier: "rare",
        aliases: []
      },
      {
        answer: "BMX",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Motocross",
        tier: "rare",
        aliases: []
      },
      {
        answer: "NASCAR",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Formula 1",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rally",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drag racing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Karting",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drifting",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowmobiling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ski jumping",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Luge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bobsled",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Skeleton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Speed skating",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Short track",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice dancing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Synchronized swimming",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water skiing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wakeboarding",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitesurfing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Windsurfing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paddleboarding",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scuba diving",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snorkeling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freediving",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cliff diving",
        tier: "rare",
        aliases: []
      },
      {
        answer: "High diving",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Synchronized diving",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Open water swimming",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Artistic swimming",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "cheeses",
    text: "Name a cheese",
    answers: [
      {
        answer: "Cheddar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mozzarella",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Swiss",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parmesan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parmigiano",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parmigiano Reggiano",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Provolone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gouda",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Camembert",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Feta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blue cheese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gorgonzola",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Roquefort",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stilton",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ricotta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cottage cheese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cream cheese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mascarpone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goat cheese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chevre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Manchego",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pecorino",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Asiago",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fontina",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Havarti",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Munster",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Muenster",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Monterey Jack",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pepper jack",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Colby",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Colby jack",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "American cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "American",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Processed cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "String cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Paneer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Halloumi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Queso fresco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cotija",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oaxaca",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Queso blanco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Burrata",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stracciatella",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taleggio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gruyere",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Emmental",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Emmentaler",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Raclette",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Appenzeller",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Comte",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beaufort",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Reblochon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Epoisses",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Langres",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Maroilles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Limburger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brick",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Edam",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leyden",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Maasdam",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jarlsberg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Norvegia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Port Salut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saint Paulin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tomme",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tomme de Savoie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ossau Iraty",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Idiazabal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roncal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mahon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tetilla",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cabrales",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Valdeon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garrotxa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iberico",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Piave",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Montasio",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bitto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Casera",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mozzarella di bufala",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scamorza",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Caciocavallo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pecorino Romano",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pecorino Toscano",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pecorino Sardo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fiore Sardo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canestrato",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ragusano",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grana Padano",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Castelmagno",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Robiola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stracchino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crescenza",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quartirolo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Squacquerone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Casu marzu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kasseri",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kefalotyri",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Manouri",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mizithra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anthotyro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Graviera",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Formaella",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Labneh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Akkawi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nabulsi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jibneh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chhena",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bandel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kalari",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chhurpi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Panela",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Requeson",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anejo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asadero",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chihuahua",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Menonita",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crema",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Farmer cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quark",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fromage blanc",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fromage frais",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neufchatel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boursin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rondele",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alouette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Laughing Cow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Babybel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Velveeta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheez Whiz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nacho cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pimento cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beer cheese",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pimento",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smoked gouda",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smoked cheddar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aged cheddar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sharp cheddar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mild cheddar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "White cheddar",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Yellow cheddar",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Extra sharp",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "drinks",
    text: "Name a drink",
    answers: [
      {
        answer: "Water",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Milk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Juice",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orange juice",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Apple juice",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coffee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Black tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Herbal tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hot chocolate",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cocoa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Soda",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pop",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cola",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coke",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pepsi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sprite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lemonade",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Limeade",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Iced tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sweet tea",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Smoothie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Milkshake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Protein shake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sports drink",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gatorade",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Energy drink",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red Bull",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red wine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "White wine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rose",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Champagne",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prosecco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cider",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hard cider",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cocktail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Martini",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Margarita",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mojito",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sangria",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whiskey",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whisky",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bourbon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scotch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vodka",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rum",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tequila",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brandy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cognac",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Liqueur",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Baileys",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kahlua",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Soju",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kombucha",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kefir",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buttermilk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Almond milk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oat milk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Soy milk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coconut milk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coconut water",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sparkling water",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seltzer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Club soda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tonic",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ginger ale",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ginger beer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Root beer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cream soda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Orange soda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grape soda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lemon lime soda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dr Pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mountain Dew",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fanta",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "A&W",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Barq's",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Arnold Palmer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Half and half",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horchata",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Agua fresca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jamaica",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tamarindo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chai",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chai latte",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Matcha",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Matcha latte",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Latte",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cappuccino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Espresso",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Americano",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Macchiato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mocha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flat white",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cortado",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cold brew",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nitro coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Iced coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frappuccino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Affogato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Irish coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turkish coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pour over",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drip coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "French press",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Instant coffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Decaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Earl Grey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "English breakfast",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peppermint tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chamomile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rooibos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oolong",
        tier: "rare",
        aliases: []
      },
      {
        answer: "White tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pu erh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yerba mate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bubble tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boba",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Milk tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thai tea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lassi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mango lassi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ayran",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kvass",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kompot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sbiten",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cyser",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pyment",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Melomel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nigori",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baijiu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shochu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Makgeolli",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pulque",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tepache",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chicha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Root beer float",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg cream",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shirley Temple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roy Rogers",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Virgin mojito",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mocktail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shrub",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Switchel",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Agua de Jamaica",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "desserts",
    text: "Name a dessert",
    answers: [
      {
        answer: "Cake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cookie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cookies",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brownie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ice cream",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gelato",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sorbet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sherbet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Frozen yogurt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pudding",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Custard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Creme brulee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Panna cotta",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tiramisu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cheesecake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mousse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trifle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parfait",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sundae",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Milkshake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cupcake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Muffin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Donut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Doughnut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eclair",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Profiterole",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cream puff",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cannoli",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Baklava",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Churro",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beignet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Funnel cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fried dough",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Apple pie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pumpkin pie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pecan pie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cherry pie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Key lime pie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lemon meringue",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chocolate cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carrot cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red velvet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Angel food cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pound cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sponge cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coffee cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fruitcake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Upside down cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lava cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Molten cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "New York cheesecake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Black forest",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Opera cake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sachertorte",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dobos torte",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Linzer torte",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tres leches",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Leche flan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Halo halo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mochi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dango",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dorayaki",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taiyaki",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manju",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anmitsu",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kakigori",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shaved ice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snow cone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Italian ice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Granita",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paleta",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Popsicle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ice pop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fudgesicle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Creamsicle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Klondike bar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Drumstick",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ice cream sandwich",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Banana split",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hot fudge sundae",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Affogato",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Baked Alaska",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cherries jubilee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Peach cobbler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Berry cobbler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crisp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crumble",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brown Betty",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buckle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slump",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grunt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pandowdy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cobbler",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bread pudding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rice pudding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tapioca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Butterscotch pudding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chocolate pudding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Banana pudding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jello",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gelatin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blancmange",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Posset",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Syllabub",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fool",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eton mess",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pavlova",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meringue",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Macaron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Macaroon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Madeleine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Financier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canelé",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kouign amann",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palmier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tuile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Biscotti",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shortbread",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sugar cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chocolate chip cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oatmeal cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snickerdoodle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peanut butter cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gingerbread",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ginger snap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Molasses cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fortune cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oreo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Whoopie pie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moon pie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Twinkie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ho Ho",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ding Dong",
        tier: "rare",
        aliases: []
      },
      {
        answer: "S'more",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smore",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rocky road",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fudge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toffee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caramel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taffy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Saltwater taffy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cotton candy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Candy apple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caramel apple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chocolate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Truffle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bonbon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Praline",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nougat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marzipan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Halva",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turkish delight",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lokum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kunafa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Basbousa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maamoul",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gulab jamun",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jalebi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rasgulla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rasmalai",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kheer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Halwa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ladoo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barfi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peda",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sandesh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ras malai",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kulfi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Falooda",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mango sticky rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thai tea ice cream",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Halo-halo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bibingka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Puto",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kutsinta",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Turon",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Banana cue",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "tools",
    text: "Name a tool",
    answers: [
      {
        answer: "Hammer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Screwdriver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wrench",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pliers",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Saw",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Drill",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tape measure",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Level",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Square",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chisel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "File",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sandpaper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clamp",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vise",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Socket",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ratchet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Allen wrench",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hex key",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Utility knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Box cutter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scissors",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shears",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Axe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hatchet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mallet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sledgehammer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crowbar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pry bar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Screw",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bolt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Washer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anchor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Staple gun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nail gun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hot glue gun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Glue gun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Soldering iron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Multimeter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wire stripper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crimper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Flashlight",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Work light",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ladder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Step stool",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wheelbarrow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shovel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spade",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hoe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Trowel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pruners",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Loppers",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hedge trimmer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lawn mower",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Leaf blower",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chainsaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Weed whacker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "String trimmer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Edger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickaxe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mattock",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Post hole digger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Auger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sledge",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tamper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jackhammer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Circular saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jigsaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Reciprocating saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miter saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Table saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Band saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Handsaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coping saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hacksaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bow saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crosscut saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rip saw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Plane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hand plane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Block plane",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Router",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Belt sander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Orbital sander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grinder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Angle grinder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bench grinder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dremel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rotary tool",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heat gun",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paint sprayer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paintbrush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roller",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Putty knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scraper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caulk gun",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Float",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hawk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plumb bob",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chalk line",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stud finder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Laser level",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caliper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Micrometer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Feeler gauge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Torque wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Breaker bar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Impact driver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Impact wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Air compressor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shop vac",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Extension cord",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Power strip",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Generator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Welder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Torch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cutting torch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anvil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Forge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bellows",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tongs",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Punch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Awl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Center punch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pin punch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drift",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reamer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Die",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Threader",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pipe wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Basin wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Strap wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oil filter wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lug wrench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tire iron",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jack stand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Creeper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Funnel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oil can",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grease gun",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Battery charger",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jumper cables",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Test light",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "OBD scanner",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "furniture",
    text: "Name a piece of furniture",
    answers: [
      {
        answer: "Chair",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Table",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Desk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sofa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Couch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Loveseat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sectional",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mattress",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dresser",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chest",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nightstand",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bookshelf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bookcase",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cabinet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cupboard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wardrobe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Armoire",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Closet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shelf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shelves",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ottoman",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Footstool",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stool",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bar stool",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bench",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Recliner",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rocking chair",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Armchair",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chaise",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chaise lounge",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Futon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Daybed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bunk bed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crib",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cradle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bassinet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Changing table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "High chair",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dining table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kitchen table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coffee table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "End table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Side table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Console table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Entry table",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "TV stand",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Entertainment center",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Media console",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Credenza",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sideboard",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buffet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hutch",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "China cabinet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Curio",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Display cabinet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Filing cabinet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "File cabinet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Office chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Desk chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gaming chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bean bag",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beanbag",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hammock",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Porch swing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Adirondack chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lawn chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Patio chair",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Picnic table",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Outdoor sofa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lounger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hammock stand",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coat rack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hall tree",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shoe rack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hat stand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Umbrella stand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Magazine rack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plant stand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ladder shelf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Etagere",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Room divider",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Screen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vanity",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Makeup table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dressing table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mirror",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Full length mirror",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheval mirror",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trunk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hope chest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toy chest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Storage bench",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cedar chest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Headboard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Footboard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bed frame",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bunk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loft bed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Murphy bed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trundle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toddler bed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bassinette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Night stand",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lamp table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nesting tables",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drop leaf table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gateleg table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pedestal table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Farm table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Refectory table",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banquette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Booth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pew",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lectern",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Podium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pulpit",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Altar",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Throne",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "body",
    text: "Name a body part",
    answers: [
      {
        answer: "Head",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hair",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Forehead",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Face",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eye",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eyes",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eyebrow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eyelash",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eyelid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nostril",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cheek",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mouth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lip",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lips",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tooth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Teeth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tongue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jaw",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Neck",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Throat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shoulder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Arm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Elbow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Forearm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wrist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hand",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Palm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Finger",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thumb",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fingernail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Knuckle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chest",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Breast",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rib",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ribs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Belly",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stomach",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Abdomen",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Navel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Belly button",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Back",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Waist",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hip",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hips",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Butt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Buttocks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bottom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thigh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Knee",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calf",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ankle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Foot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Feet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Toenail",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sole",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Arch",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Muscle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Heart",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lung",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brain",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Liver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kidney",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blood",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vein",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Artery",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nerve",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tendon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ligament",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cartilage",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Joint",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Skull",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jawbone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Collarbone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clavicle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shoulder blade",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scapula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ribcage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sternum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pelvis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Femur",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tibia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fibula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Humerus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Radius",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ulna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Patella",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kneecap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tailbone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coccyx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vertebra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gums",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uvula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tonsil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adenoid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sinus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Temple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Widow's peak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dimple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freckle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wrinkle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Birthmark",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bellybutton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Armpit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Groin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crotch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Private parts",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Genitals",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Penis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vagina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Testicle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ovary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uterus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nipple",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Areola",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adam's apple",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Voice box",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Windpipe",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "school",
    text: "Name a school subject",
    answers: [
      {
        answer: "Math",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mathematics",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Algebra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Geometry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Calculus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Trigonometry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Statistics",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Arithmetic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Science",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Biology",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chemistry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Physics",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Earth science",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Astronomy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Geology",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ecology",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Anatomy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Physiology",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "English",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Literature",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Writing",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Reading",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grammar",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spelling",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vocabulary",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "History",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "World history",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "US history",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Civics",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Government",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Economics",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Geography",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Social studies",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Psychology",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sociology",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anthropology",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Philosophy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ethics",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Religion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Theology",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Art",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Music",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Band",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Choir",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Orchestra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Theater",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Drama",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dance",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Physical education",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "PE",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gym",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Health",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Computer science",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coding",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Programming",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Robotics",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Engineering",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Woodshop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Metalshop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Home economics",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Home ec",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cooking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Culinary",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sewing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Business",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Accounting",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Marketing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Finance",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Journalism",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Media",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Film",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Photography",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Graphic design",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spanish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "French",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "German",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Latin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chinese",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Japanese",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Italian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sign language",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "ASL",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "ESL",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Debate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Speech",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Public speaking",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Forensics",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Model UN",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yearbook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Newspaper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Study hall",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Homeroom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Advisory",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Library",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Research",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Logic",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Critical thinking",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Creative writing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Poetry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shakespeare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "American literature",
        tier: "rare",
        aliases: []
      },
      {
        answer: "British literature",
        tier: "rare",
        aliases: []
      },
      {
        answer: "World literature",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Composition",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhetoric",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Precalculus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pre-calc",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Calculus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Biology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Chemistry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Physics",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP History",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP English",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP US History",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP World History",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Government",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Psychology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "AP Computer Science",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Data science",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Probability",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Discrete math",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Linear algebra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Differential equations",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Number theory",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Topology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Organic chemistry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Biochemistry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Genetics",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Microbiology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zoology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Botany",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marine biology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Environmental science",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Meteorology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oceanography",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paleontology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Archaeology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Linguistics",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Political science",
        tier: "rare",
        aliases: []
      },
      {
        answer: "International relations",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Law",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Criminal justice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Education",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nursing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Medicine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pharmacy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kinesiology",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nutrition",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Agriculture",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Horticulture",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Veterinary science",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "holidays",
    text: "Name a holiday",
    answers: [
      {
        answer: "Christmas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thanksgiving",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Halloween",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Easter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "New Year",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "New Year's Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "New Years",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "New Year's Eve",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Independence Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fourth of July",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "July 4th",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "4th of July",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Memorial Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Labor Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Veterans Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Presidents Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "MLK Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Martin Luther King Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Juneteenth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Columbus Day",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Indigenous Peoples Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Valentine's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Valentines Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "St Patrick's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saint Patrick's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mother's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mothers Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Father's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fathers Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Earth Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arbor Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Groundhog Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "April Fools",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "April Fool's Day",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cinco de Mayo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hanukkah",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chanukah",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Passover",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rosh Hashanah",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yom Kippur",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Purim",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sukkot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ramadan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eid al-Fitr",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eid al-Adha",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Diwali",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Holi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vesak",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lunar New Year",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chinese New Year",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nowruz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kwanzaa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boxing Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Good Friday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ash Wednesday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Palm Sunday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Maundy Thursday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Holy Saturday",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pentecost",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "All Saints Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "All Souls Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Day of the Dead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dia de los Muertos",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Epiphany",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Three Kings Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Candlemas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mardi Gras",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fat Tuesday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carnival",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oktoberfest",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guy Fawkes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bonfire Night",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Remembrance Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anzac Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Australia Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canada Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bastille Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Waitangi Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "King's Birthday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Queen's Birthday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "May Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "International Women's Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pride",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pride Month",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black Friday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cyber Monday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Small Business Saturday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pi Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Star Wars Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Talk Like a Pirate Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "National Donut Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "National Ice Cream Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tax Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Election Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Inauguration Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flag Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Patriot Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pearl Harbor Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Constitution Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bill of Rights Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "National Day",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Birthday",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anniversary",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Wedding anniversary",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Graduation",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "gems",
    text: "Name a gemstone",
    answers: [
      {
        answer: "Diamond",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ruby",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sapphire",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Emerald",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Amethyst",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Topaz",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Opal",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pearl",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jade",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turquoise",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aquamarine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garnet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peridot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Citrine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tanzanite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Morganite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alexandrite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spinel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zircon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tourmaline",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Moonstone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sunstone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Labradorite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Onyx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Agate",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jasper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carnelian",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chalcedony",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chrysoprase",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bloodstone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heliotrope",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lapiz",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lapis lazuli",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Malachite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Azurite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sodalite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Amazonite",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aventurine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Quartz",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rose quartz",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Smoky quartz",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clear quartz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rock crystal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tiger's eye",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tigers eye",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hawk's eye",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cat's eye",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Obsidian",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coral",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ivory",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mother of pearl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Abalone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shell",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pyrite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hematite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Magnetite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fluorite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apatite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kyanite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iolite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kunzite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hiddenite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chrome diopside",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tsavorite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Demantoid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rhodolite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spessartite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hessonite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Almandine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pyrope",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Andradite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grossular",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uvarovite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Padparadscha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Star sapphire",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Star ruby",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cat's eye chrysoberyl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chrysoberyl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beryl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Heliodor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goshenite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red beryl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bixbite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Benitoite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taaffeite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Painite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Musgravite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grandidierite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Serendibite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jeremejevite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Poudretteite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pezzottaite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pink diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yellow diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Champagne diamond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moissanite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cubic zirconia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "CZ",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Synthetic sapphire",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lab grown diamond",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Rhinestone",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Geode",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "metals",
    text: "Name a metal",
    answers: [
      {
        answer: "Iron",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Steel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Copper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aluminum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aluminium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gold",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Silver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Platinum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lead",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zinc",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nickel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Titanium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chromium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chrome",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cobalt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Magnesium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Manganese",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tungsten",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Molybdenum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Vanadium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Palladium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhodium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iridium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Osmium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ruthenium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mercury",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cadmium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bismuth",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Antimony",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beryllium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lithium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sodium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Potassium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Calcium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Barium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Strontium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cesium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rubidium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Francium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Radium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Uranium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Plutonium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thorium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Neptunium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Americium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gallium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thallium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bronze",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brass",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pewter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Solder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cast iron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wrought iron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stainless steel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carbon steel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Galvanized steel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tool steel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Damascus steel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pig iron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ingot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Foil",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sheet metal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wire",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rebar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alloy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amalgam",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electrum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "White gold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rose gold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sterling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sterling silver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Britannia silver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fine silver",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fine gold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bullion",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nugget",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ore",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anodized aluminum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chrome plating",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nickel plating",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gold leaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silver leaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Copper pipe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aluminum foil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tin foil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lead pipe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zinc coating",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brass fitting",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bronze statue",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pewter mug",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cast aluminum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Die cast",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pot metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "White metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gunmetal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bell metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Speculum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Inconel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hastelloy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nitinol",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shape memory alloy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Babbitt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Type metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wood's metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Field's metal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Galinstan",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "NaK",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Sodium potassium",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "rivers",
    text: "Name a river",
    answers: [
      {
        answer: "Nile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Amazon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mississippi",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Missouri",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yangtze",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yellow River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ganges",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Indus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Danube",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rhine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thames",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Seine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Volga",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Colorado",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rio Grande",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Columbia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Snake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ohio",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tennessee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hudson",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Potomac",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Delaware",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Susquehanna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Charles",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chicago River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Illinois River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Arkansas River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Red River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Platte",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kansas River",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Canadian River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pecos",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gila",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sacramento",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "San Joaquin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Willamette",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fraser",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mackenzie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yukon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "St Lawrence",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saint Lawrence",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ottawa River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nelson",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Churchill",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Peace River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Athabasca",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slave River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Liard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Skeena",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Columbia River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fraser River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Usumacinta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Orinoco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Parana",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Paraguay River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Uruguay River",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sao Francisco",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tocantins",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Xingu",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Madeira",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Negro",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Congo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zambezi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Niger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Orange River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Limpopo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Senegal River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Volta",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Okavango",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blue Nile",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "White Nile",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Euphrates",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tigris",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jordan River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amu Darya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Syr Darya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ob",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yenisei",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lena",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amur",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mekong",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Irrawaddy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Salween",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Brahmaputra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yamuna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Godavari",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Krishna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Narmada",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tapti",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kaveri",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indus River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sutlej",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ravi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chenab",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jhelum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Beas",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pearl River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Xi Jiang",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Huang He",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yangtze River",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chang Jiang",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mekong River",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hong River",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chao Phraya",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Irrawaddy River",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Murray",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Darling",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Murrumbidgee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lachlan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cooper Creek",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Waikato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clutha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shannon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Liffey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clyde",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Severn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mersey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tyne",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trent",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Avon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wye",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tay",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Forth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loire",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Garonne",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dordogne",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gironde",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Po",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Arno",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tiber",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adige",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ebro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tagus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Douro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guadalquivir",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elbe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oder",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vistula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dnieper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dniester",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Don",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Daugava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nemunas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neva",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ural",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Donets",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vltava",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moldau",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Inn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Isar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Main",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moselle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Meuse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scheldt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Weser",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ems",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Rhine River",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "mountains",
    text: "Name a mountain",
    answers: [
      {
        answer: "Everest",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Everest",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "K2",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kangchenjunga",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lhotse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Makalu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cho Oyu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dhaulagiri",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Manaslu",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nanga Parbat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Annapurna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gasherbrum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Broad Peak",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shishapangma",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kilimanjaro",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Kilimanjaro",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kenya",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Kenya",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elbrus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mont Blanc",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Matterhorn",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Denali",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount McKinley",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Rainier",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Whitney",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mount Elbert",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pikes Peak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Longs Peak",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Hood",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Shasta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount St Helens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Saint Helens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Adams",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Baker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Olympus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Washington",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Katahdin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Mitchell",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grand Teton",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Rushmore",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Half Dome",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "El Capitan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Fuji",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fuji",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aconcagua",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chimborazo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cotopaxi",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Huascaran",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Illimani",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ojos del Salado",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Logan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Robson",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Assiniboine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Fairweather",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Hubbard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mount Saint Elias",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Foraker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Hunter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Hayes",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Marcus Baker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Blackburn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Sanford",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Bona",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Churchill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Bear",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vinson",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Vinson",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Erebus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Erebus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aoraki",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Cook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aspiring",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Aspiring",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tasman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Tasman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kosciuszko",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Kosciuszko",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Townsend",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Townsend",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wilhelm",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Wilhelm",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puncak Jaya",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carstensz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kinabalu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mount Kinabalu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kerinci",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Semeru",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rinjani",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Agung",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Merapi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Krakatoa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tambora",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mayon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pinatubo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aso",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sakurajima",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ontake",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hakusan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tateyama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yari",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hotaka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitadake",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tupungato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mercedario",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yerupaja",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coropuna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ampato",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sajama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Illampu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ancohuma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Huayna Potosi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cayambe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Antisana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tungurahua",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sangay",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ruiz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tolima",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Huila",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pico Bolivar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pico Cristobal Colon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pico Humboldt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mount Roraima",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Auyan Tepui",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angel Falls mountain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pico da Neblina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pico 31 de Marco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bandeira",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Agulhas Negras",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toubkal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Meru",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rwenzori",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stanley",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Speke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ras Dashen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mount Cameroon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Table Mountain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drakensberg",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thabana Ntlenyana",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Mafadi",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Brandberg",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "dinosaurs",
    text: "Name a dinosaur",
    answers: [
      {
        answer: "T. rex",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "T-rex",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tyrannosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tyrannosaurus rex",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Triceratops",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stegosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Velociraptor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Raptor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brachiosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brontosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Apatosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Diplodocus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Allosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spinosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ankylosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pachycephalosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parasaurolophus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Iguanodon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hadrosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Maiasaura",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Corythosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lambeosaurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Edmontosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Deinonychus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Utahraptor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Microraptor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Archaeopteryx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Compsognathus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gallimimus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ornithomimus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oviraptor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Therizinosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carnotaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Giganotosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carcharodontosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mapusaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Acrocanthosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Suchomimus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Baryonyx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Irritator",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dilophosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coelophysis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Herrerasaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eoraptor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Plateosaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Massospondylus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Riojasaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Argentinosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Patagotitan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dreadnoughtus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Supersaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sauroposeidon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Camarasaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amargasaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nigersaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saltasaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alamosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kentrosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Huayangosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tuojiangosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gastonia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Euoplocephalus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Saichania",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pinacosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Styracosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Centrosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pachyrhinosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Einiosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chasmosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pentaceratops",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kosmoceratops",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Protoceratops",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Psittacosaurus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leaellynasaura",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hypsilophodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thescelosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dryosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tenontosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ouranosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Muttaburrasaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shantungosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tsintaosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Olorotitan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nipponosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Minmi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scelidosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Heterodontosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lesothosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scutellosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dimetrodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pteranodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pterodactyl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quetzalcoatlus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mosasaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plesiosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elasmosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ichthyosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Liopleurodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kronosaurus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Megalodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dunkleosteus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tiktaalik",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sabertooth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Woolly mammoth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mammoth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mastodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smilodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dire wolf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Glyptodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Megatherium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dodo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Megalania",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Andrewsarchus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Indricotherium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uintatherium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Basilosaurus",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ambulocetus",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Pakicetus",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "myths",
    text: "Name a mythical creature",
    answers: [
      {
        answer: "Dragon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Unicorn",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Phoenix",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Griffin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gryphon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pegasus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Centaur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Minotaur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mermaid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Merman",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Siren",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kraken",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leviathan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cyclops",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Giant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Troll",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ogre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goblin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fairy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pixie",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sprite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gnome",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dwarf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leprechaun",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Banshee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ghost",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vampire",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Werewolf",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zombie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mummy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Witch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wizard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Warlock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hydra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chimera",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sphinx",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cerberus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Medusa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gorgon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Harpy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fury",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Satyr",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Faun",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nymph",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dryad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Naiad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kelpie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Selkie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bunyip",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yeti",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Abominable snowman",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bigfoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sasquatch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Loch Ness monster",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nessie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mothman",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chupacabra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jersey devil",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thunderbird",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roc",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Simurgh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garuda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Qilin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kirin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Foo dog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chinese dragon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wyvern",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Drake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lindworm",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Basilisk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cockatrice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Manticore",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amphisbaena",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ladon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ouroboros",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jormungandr",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fenrir",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sleipnir",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nidhogg",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ratatoskr",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hugin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Munin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Valkyrie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dullahan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pooka",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Clurichaun",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Far darrig",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bean nighe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Each uisge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Merrow",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Finfolk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nuckelavee",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Redcap",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boggart",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brownie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hob",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hobgoblin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kobold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Imp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Familiar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Djinn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Genie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ifrit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ghoul",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ziz",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Behemoth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tanuki",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitsune",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tengu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kappa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yuki onna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jorogumo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nue",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baku",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Houou",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fenghuang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Long",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pixiu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baihu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Xuanwu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zhuque",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Qinglong",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jiangshi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Huli jing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nine tailed fox",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bixi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chiwen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yazi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Suanni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bi an",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baxia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taotie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hundun",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Qiongqi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Taowu",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Xiezhi",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Bai ze",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "constellations",
    text: "Name a constellation",
    answers: [
      {
        answer: "Orion",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ursa Major",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Big Dipper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ursa Minor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Little Dipper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cassiopeia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Draco",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cygnus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lyra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aquila",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pegasus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Andromeda",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Perseus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Taurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gemini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cancer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Virgo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Libra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scorpius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Scorpio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sagittarius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capricornus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capricorn",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aquarius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pisces",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aries",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Canis Major",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Canis Minor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lepus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eridanus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cetus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hydra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Centaurus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crux",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Southern Cross",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carina",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vela",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puppis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pyxis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Columba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Caelum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fornax",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sculptor",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Phoenix",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tucana",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pavo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Octans",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chamaeleon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Musca",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Circinus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triangulum Australe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Corona Australis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Telescopium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Microscopium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Piscis Austrinus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horologium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reticulum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dorado",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mensa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hydrus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Volans",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pictor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monoceros",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Antlia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crater",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Corvus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sextans",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leo Minor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lynx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Camelopardalis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Auriga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cepheus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lacerta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Triangulum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coma Berenices",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bootes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Canes Venatici",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Corona Borealis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hercules",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vulpecula",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sagitta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Delphinus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Equuleus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ophiuchus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Serpens",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Scutum",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Norma",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "elements",
    text: "Name a chemical element",
    answers: [
      {
        answer: "Hydrogen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Helium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lithium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beryllium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Boron",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carbon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nitrogen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oxygen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fluorine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Neon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sodium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Magnesium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aluminum",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aluminium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Silicon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Phosphorus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sulfur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sulphur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chlorine",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Argon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Potassium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Calcium",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scandium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Titanium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vanadium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chromium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manganese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cobalt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nickel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Copper",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zinc",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gallium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Germanium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arsenic",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Selenium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bromine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Krypton",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rubidium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Strontium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yttrium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zirconium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Niobium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Molybdenum",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Technetium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ruthenium",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhodium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Palladium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Silver",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cadmium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Indium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Antimony",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tellurium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Iodine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Xenon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cesium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Barium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lanthanum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cerium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Praseodymium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Neodymium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Promethium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Samarium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Europium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gadolinium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Terbium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dysprosium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Holmium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Erbium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thulium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ytterbium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lutetium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hafnium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tantalum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tungsten",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhenium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Osmium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Iridium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Platinum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gold",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mercury",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thallium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lead",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bismuth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Polonium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Astatine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Radon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Francium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Radium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Actinium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thorium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Protactinium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Uranium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neptunium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Plutonium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Americium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Berkelium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Californium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Einsteinium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fermium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mendelevium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nobelium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lawrencium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rutherfordium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dubnium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seaborgium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bohrium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hassium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Meitnerium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Darmstadtium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roentgenium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Copernicium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nihonium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flerovium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moscovium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Livermorium",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Tennessine",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Oganesson",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "units",
    text: "Name a unit of measurement",
    answers: [
      {
        answer: "Meter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Metre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Centimeter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Centimetre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Millimeter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kilometer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kilometre",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Foot",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Feet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Inch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nautical mile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "League",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fathom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Furlong",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rod",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chain",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hand",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cubit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Light year",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Light-year",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parsec",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Astronomical unit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "AU",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kilogram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Milligram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Microgram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ton",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tonne",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pound",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ounce",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stone",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grain",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Carat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Liter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Litre",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Milliliter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gallon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Quart",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pint",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cup",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tablespoon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Teaspoon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fluid ounce",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Barrel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Second",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Minute",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hour",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Day",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Week",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Month",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Year",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Decade",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Century",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Millisecond",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Microsecond",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nanosecond",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hertz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kilohertz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Megahertz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gigahertz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Watt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kilowatt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Megawatt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horsepower",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Joule",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calorie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kilocalorie",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "BTU",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Volt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ampere",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ohm",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coulomb",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Farad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Henry",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tesla",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gauss",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Weber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Siemens",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pascal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Atmosphere",
        tier: "rare",
        aliases: []
      },
      {
        answer: "PSI",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Torr",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Millibar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Newton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dyne",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kelvin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Celsius",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fahrenheit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rankine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Degree",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Radian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Candela",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lumen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lux",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Becquerel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gray",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sievert",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Roentgen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Decibel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Byte",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kilobyte",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Megabyte",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gigabyte",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Terabyte",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Knot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mach",
        tier: "rare",
        aliases: []
      },
      {
        answer: "RPM",
        tier: "rare",
        aliases: []
      },
      {
        answer: "MPH",
        tier: "rare",
        aliases: []
      },
      {
        answer: "KPH",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Percent",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dozen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Score",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gross",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ream",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bakers dozen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Karat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Proof",
        tier: "rare",
        aliases: []
      },
      {
        answer: "pH",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Richter",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Beaufort",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Mohs",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "cloudtypes",
    text: "Name a type of cloud",
    answers: [
      {
        answer: "Cumulus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stratus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cirrus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nimbus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cumulonimbus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nimbostratus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Altostratus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Altocumulus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cirrostratus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cirrocumulus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stratocumulus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mist",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Contrail",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mammatus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lenticular",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lenticular cloud",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shelf cloud",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wall cloud",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Funnel cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Roll cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arcus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anvil",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anvil cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thunderhead",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Storm cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rain cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Snow cloud",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fair weather cumulus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cumulus humilis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cumulus mediocris",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cumulus congestus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Towering cumulus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Castellanus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Undulatus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Floccus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spissatus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fibratus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Uncinus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cirrus uncinus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mare's tail",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mackerel sky",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Herringbone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kelvin Helmholtz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kelvin-Helmholtz",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wave cloud",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Banner cloud",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pileus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Velum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pannus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scud",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fractocumulus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fractostratus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fractus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Humilis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mediocris",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Congestus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calvus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capillatus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Incus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Praecipitatio",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Virga",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tuba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Murus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cauda",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flumen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asperitas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Undulatus asperatus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Noctilucent",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Noctilucent cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nacreous",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mother of pearl cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Polar stratospheric cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pyrocumulus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pyrocumulonimbus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flammagenitus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Homogenitus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Homomutatus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cirrus homogenitus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Distrail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hole punch cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fallstreak hole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cavum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aircraft cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ship track",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Morning glory cloud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Morning glory",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steam devil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steam fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sea smoke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Radiation fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Advection fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Upslope fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Valley fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ice fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freezing fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ground fog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Haar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smog",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Haze",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Vog",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "fabrics",
    text: "Name a fabric",
    answers: [
      {
        answer: "Cotton",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wool",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Silk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Linen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Polyester",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nylon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rayon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spandex",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lycra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elastane",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Acrylic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cashmere",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mohair",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Angora",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alpaca",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fleece",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flannel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Denim",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Canvas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Twill",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Satin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Velvet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Velour",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Corduroy",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tweed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Herringbone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chambray",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oxford",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Poplin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Broadcloth",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Muslin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gauze",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chiffon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Organza",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tulle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lace",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brocade",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Damask",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jacquard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Taffeta",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sateen",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jersey",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Knit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Interlock",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rib knit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "French terry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Terry cloth",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Towel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Felt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Suede",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Leather",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Faux leather",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vinyl",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pleather",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Microfiber",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bamboo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hemp",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jute",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Burlap",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hessian",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ramie",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Modal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tencel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lyocell",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Viscose",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Acetate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triacetate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Olefin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polypropylene",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Neoprene",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gore-Tex",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ripstop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ballistic nylon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cordura",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kevlar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nomex",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aramid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dyneema",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spectra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Carbon fiber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fiberglass",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mesh",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Netting",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crinoline",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Buckram",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Interfacing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fusible",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Quilt batting",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Batting",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wadding",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Down",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sheepskin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shearling",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fur",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Faux fur",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Minky",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chenille",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boucle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Donegal",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harris tweed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tartan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Plaid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gingham",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seersucker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Madras",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Batik",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ikat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kente",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mudcloth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shweshwe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ankara",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitenge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dashiki cloth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brocade silk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dupioni",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shantung",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Habotai",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charmeuse",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crepe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crepe de chine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Georgette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Challis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Voile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lawn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Batiste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cambric",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Percale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flannelette",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brushed cotton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moleskin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Velveteen",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Needlecord",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pinwale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wide wale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stretch denim",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raw denim",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Selvedge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oxford cloth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pinpoint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Herringbone twill",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gabardine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Serge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Doeskin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Melton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boiled wool",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Loden",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Merino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shetland",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lambswool",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Icelandic wool",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vicuna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cashgora",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Qiviut",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Camel hair",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yak",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Llama",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silk noil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Raw silk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tussah",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eri",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Muga",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Spider silk",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "herbs",
    text: "Name an herb or spice",
    answers: [
      {
        answer: "Salt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Black pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cinnamon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nutmeg",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Clove",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cloves",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ginger",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garlic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Onion powder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paprika",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cumin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coriander",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turmeric",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chili",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chili powder",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cayenne",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Red pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crushed red pepper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oregano",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basil",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thyme",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rosemary",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Parsley",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cilantro",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dill",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mint",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chive",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chives",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bay leaf",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bay",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tarragon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marjoram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Savory",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fennel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anise",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Star anise",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cardamom",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Allspice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mustard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mustard seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sesame",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Poppy seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Celery seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Caraway",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fenugreek",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saffron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vanilla",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cocoa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Curry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Curry powder",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Garam masala",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Five spice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chinese five spice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Za'atar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Zaatar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sumac",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Harissa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Berbere",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ras el hanout",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Old Bay",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Italian seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Herbes de Provence",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Poultry seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pumpkin spice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apple pie spice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickling spice",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Everything bagel seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ranch seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Taco seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chili seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cajun seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Creole seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jerk seasoning",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lemon pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garlic salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seasoned salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Onion salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Celery salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sea salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kosher salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Himalayan salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pink salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Smoked salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flaky salt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "White pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green peppercorn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pink peppercorn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sichuan pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Szechuan pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Long pepper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Grains of paradise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cubeb",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mace",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Juniper",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Juniper berry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horseradish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wasabi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Galangal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemongrass",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kaffir lime",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Makrut lime",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lime leaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curry leaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pandan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shiso",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Perilla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Epazote",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Culantro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Recao",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sawtooth coriander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vietnamese coriander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thai basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Holy basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemon basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Purple basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Genovese basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sweet basil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mexican oregano",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemon thyme",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lavender",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chamomile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hibiscus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rose",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jasmine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spearmint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peppermint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chocolate mint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Apple mint",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pennyroyal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Catnip",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemon balm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bee balm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bergamot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Borage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chervil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lovage",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sorrel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salad burnet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hyssop",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Angelica",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fennel frond",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dill weed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Italian parsley",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flat leaf parsley",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curly parsley",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Coriander leaf",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scallion",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Garlic chive",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ramp",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Shallot",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Leek green",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "nuts",
    text: "Name a nut or seed",
    answers: [
      {
        answer: "Peanut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Almond",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Walnut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pecan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cashew",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pistachio",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hazelnut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Filbert",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Macadamia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brazil nut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pine nut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pignoli",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chestnut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Acorn",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coconut",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sunflower seed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pumpkin seed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pepita",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sesame",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sesame seed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chia seed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flax",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Flaxseed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Linseed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hemp seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hemp heart",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Poppy seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Quinoa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Buckwheat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Amaranth",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Millet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wild rice",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Watermelon seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cantaloupe seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Squash seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cucumber seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tomato seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Apple seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Orange seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grape seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pomegranate seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lotus seed",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water chestnut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ginkgo nut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kola nut",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Betel nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Areca nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Candlenut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kukui",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Souari nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pili nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canarium",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paradise nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Monkey pot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Shea nut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Illipe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mowrah",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Neem seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cottonseed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Safflower seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canola",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rapeseed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mustard seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cumin seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coriander seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fennel seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Caraway seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anise seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Celery seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dill seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nigella seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kalonji",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fenugreek seed",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cardamom seed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ajwain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carom",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asafoetida",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Poppy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tahini seed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sunflower",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pumpkin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Watermelon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hemp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Basil seed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sabja",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Falooda seed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Psyllium",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Isabgol",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Buckwheat groat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kasha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sorghum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Teff",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fonio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freekeh",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Farro",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spelt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Einkorn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Emmer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kamut",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barley",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oats",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wheat berry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rye berry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Corn kernel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hominy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grits",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Polenta",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brown rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Arborio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Basmati",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jasmine rice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sushi rice",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Sticky rice",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Glutinous rice",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "condiments",
    text: "Name a condiment",
    answers: [
      {
        answer: "Ketchup",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Catsup",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mustard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Yellow mustard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dijon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spicy mustard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Honey mustard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mayonnaise",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mayo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Relish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pickle relish",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hot sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tabasco",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sriracha",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cholula",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Frank's",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Soy sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tamari",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Teriyaki",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hoisin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Oyster sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fish sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Worcestershire",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Worcester sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Steak sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "A1",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Barbecue sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "BBQ sauce",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ranch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ranch dressing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thousand island",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Italian dressing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Caesar dressing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Blue cheese dressing",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vinaigrette",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Balsamic",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Olive oil",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vinegar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Apple cider vinegar",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Honey",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Maple syrup",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jam",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jelly",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marmalade",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Preserves",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nutella",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Peanut butter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Almond butter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cream cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Butter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Margarine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sour cream",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yogurt",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tzatziki",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hummus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guacamole",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Salsa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pico de gallo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Queso",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nacho cheese",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tartar sauce",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cocktail sauce",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Horseradish",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wasabi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ginger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickled ginger",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kimchi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sauerkraut",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pickles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Olives",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capers",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anchovy paste",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miso",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miso paste",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tahini",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harissa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chimichurri",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pesto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aioli",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garlic aioli",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Remoulade",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rouille",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Romesco",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Muhammara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Baba ganoush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Raita",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chutney",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mango chutney",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mint chutney",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tamarind",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Plum sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Duck sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweet and sour",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sweet chili",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chili crisp",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chili oil",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lao gan ma",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "XO sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black bean sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garlic sauce",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "White sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brown sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gravy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Au jus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hollandaise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bearnaise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bechamel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alfredo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marinara",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tomato sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pizza sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pasta sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alfredo sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheese sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nacho sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Enchilada sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Adobo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sofrito",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Recaito",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gochujang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Doenjang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ssamjang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gochugaru",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Doubanjiang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chili bean paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black vinegar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rice vinegar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mirin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sake",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shaoxing",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sesame oil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peanut sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Satay sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Curry paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red curry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Green curry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yellow curry",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Massaman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tom yum paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Laksa paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rendang paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sambal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sambal oelek",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sweet chili sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nuoc cham",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nam prik",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nam pla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shrimp paste",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Belacan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Terasi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bagoong",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Patis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toyomansi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banana ketchup",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mang Tomas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lechon sauce",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spiced vinegar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cane vinegar",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Coconut vinegar",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Palm vinegar",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "rooms",
    text: "Name a room in a house",
    answers: [
      {
        answer: "Kitchen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bathroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bedroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Living room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Family room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dining room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Office",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Study",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Library",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Den",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Playroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Game room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rec room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basement",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Attic",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Garage",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Laundry room",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mudroom",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pantry",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Closet",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hallway",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Foyer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Entry",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Entryway",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vestibule",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Porch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Patio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Deck",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Balcony",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sunroom",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Conservatory",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Greenhouse",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Workshop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Studio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gym",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Home gym",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Media room",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Theater",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Home theater",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Music room",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nursery",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guest room",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Master bedroom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Primary bedroom",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kids room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Loft",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bonus room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Utility room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Furnace room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boiler room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Storage room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cellar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wine cellar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Root cellar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crawlspace",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crawl space",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Powder room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Half bath",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ensuite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jack and jill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Walk-in closet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Linen closet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coat closet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Butler pantry",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scullery",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breakfast nook",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Breakfast room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Eat-in kitchen",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Great room",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sitting room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drawing room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parlor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Parlour",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lounge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Billiard room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pool room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Card room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smoking room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Home office",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sewing room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Craft room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Art studio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Darkroom",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Practice room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sauna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steam room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hot tub room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mud room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boot room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dog room",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Catio",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carport",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Barn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stable",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tool shed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Potting shed",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pool house",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cabana",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guest house",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mother in law suite",
        tier: "rare",
        aliases: []
      },
      {
        answer: "ADU",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Apartment",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Attic bedroom",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Finished basement",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Man cave",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "She shed",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "utensils",
    text: "Name a kitchen utensil",
    answers: [
      {
        answer: "Spoon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fork",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Butter knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Steak knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chef knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paring knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bread knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Serrated knife",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cleaver",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spatula",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turner",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ladle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Whisk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tongs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Peeler",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Grater",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zester",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Can opener",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bottle opener",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Corkscrew",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Rolling pin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Measuring cup",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Measuring spoon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Colander",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Strainer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sieve",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Funnel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mixing bowl",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cutting board",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chopping board",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Frying pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Skillet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saucepan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stockpot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dutch oven",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wok",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Baking sheet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cookie sheet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cake pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Muffin tin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Loaf pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pie dish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Casserole dish",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Roasting pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Grill pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Saute pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sauteuse",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crepe pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Griddle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Waffle iron",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Toaster",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kettle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Teapot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coffee pot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "French press",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mug",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cup",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Glass",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Plate",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bowl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Platter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Serving spoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Salad tongs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pasta fork",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spaghetti spoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slotted spoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wooden spoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rubber spatula",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Silicone spatula",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Offset spatula",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bench scraper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dough scraper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pastry brush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Basting brush",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meat thermometer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Timer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oven mitt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pot holder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apron",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dish towel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sponge",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Scrubber",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dish rack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trivet",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cooling rack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Piping bag",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cookie cutter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pizza cutter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pizza wheel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ice cream scoop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Melon baller",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Apple corer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Garlic press",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mortar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pestle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mortar and pestle",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mandoline",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spiralizer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Julienne peeler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Citrus juicer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemon squeezer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reamer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Salad spinner",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oil sprayer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baster",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turkey baster",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitchen shears",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kitchen scissors",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Poultry shears",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nutcracker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lobster cracker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oyster knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Clam knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheese knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butter curler",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheese slicer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheese plane",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg slicer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg separator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pastry blender",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dough whisk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Danish dough whisk",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bench knife",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lame",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Banneton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Proofing basket",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pizza stone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pizza peel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baking stone",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cast iron",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cast iron skillet",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Carbon steel pan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nonstick pan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stainless pan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rondeau",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brazier",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Braiser",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tagine",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Paella pan",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grill basket",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Skewer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kebab skewer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Toothpick",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cake tester",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Candy thermometer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Deep fry thermometer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scale",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Kitchen scale",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Thermometer",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "planets_moons",
    text: "Name a moon",
    answers: [
      {
        answer: "Moon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "The Moon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Luna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Phobos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Deimos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Io",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Europa",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ganymede",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Callisto",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Titan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Enceladus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mimas",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tethys",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dione",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iapetus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hyperion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Phoebe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Janus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Epimetheus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pandora",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prometheus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Atlas",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pan",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Daphnis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Helene",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Telesto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calypso",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Methone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pallene",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polydeuces",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aegaeon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anthe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "S/2009 S 1",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miranda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ariel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Umbriel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Titania",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oberon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Puck",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Triton",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Nereid",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Proteus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Larissa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Galatea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Despina",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thalassa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Naiad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Halimede",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Psamathe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sao",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Laomedeia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Neso",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hippocamp",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nix",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hydra",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kerberos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Styx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dysnomia",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hiʻiaka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Namaka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Weywot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vanth",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ilmarë",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Actaea",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "MK 2",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "S/2015 (136472) 1",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "dogcommands",
    text: "Name a dog command",
    answers: [
      {
        answer: "Sit",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Stay",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Come",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Down",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lie down",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Heel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leave it",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Drop it",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fetch",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Speak",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Shake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Paw",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Roll over",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Play dead",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bang",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spin",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Twirl",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Circle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Back up",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wait",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Place",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bed",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kennel",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crate",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Off",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "No",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yes",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Good",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Quiet",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Settle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Watch me",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Look",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Touch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Target",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Find it",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Search",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seek",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Retrieve",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hold",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Give",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Take it",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Out",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Release",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gentle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Easy",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slow",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Steady",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whoa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stand",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Stand up",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sit pretty",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beg",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "High five",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wave",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bow",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crawl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Army crawl",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jump",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hurdle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tunnel",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Weave",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Around",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Through",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Over",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Under",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Left",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Right",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Middle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Center",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Forward",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Go",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Run",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Walk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trot",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Canter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gallop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Stop",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Halt",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Freeze",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Break",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Free",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Okay",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "OK",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "All done",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Finished",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Enough",
        tier: "rare",
        aliases: []
      },
      {
        answer: "That's enough",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Good boy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Good girl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Good dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Well done",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nice",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Click",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marker",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Load",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Reload",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cover",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hide",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Find",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Track",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scent",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alert",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Indicate",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Point",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hup",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kennel up",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Load up",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Car",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ride",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Outside",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Potty",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Go potty",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Do your business",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hurry up",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Inside",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Door",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bedtime",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dinner",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Food",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Drink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Treat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cookie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Walkies",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Park",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Car ride",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bath",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Brush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nails",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Vet",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Medicine",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "playground",
    text: "Name a playground game",
    answers: [
      {
        answer: "Tag",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Freeze tag",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "TV tag",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Duck duck goose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hide and seek",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hide and go seek",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Red light green light",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mother may I",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Simon says",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Follow the leader",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Musical chairs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hot potato",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Telephone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chinese whispers",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Red rover",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Capture the flag",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Kick the can",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sardines",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Flashlight tag",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Manhunt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ghost in the graveyard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sharks and minnows",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Marco Polo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Keep away",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Monkey in the middle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Piggy in the middle",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dodgeball",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Four square",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hopscotch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jump rope",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Double dutch",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hula hoop",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jacks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marbles",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yo-yo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kendama",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cup and ball",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pick-up sticks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tiddlywinks",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jenga",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kerplunk",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Connect four",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tic tac toe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Noughts and crosses",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rock paper scissors",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Roshambo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Odds and evens",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Thumb war",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mercy",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Uncle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chicken",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bloody knuckles",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slaps",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hand slap",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Patty cake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pat-a-cake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Miss Mary Mack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Down by the banks",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slide",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Swing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Seesaw",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Teeter totter",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Merry go round",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Monkey bars",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jungle gym",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Climbing frame",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sandbox",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sandpit",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spring rider",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Balance beam",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tire swing",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Zip line",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Obstacle course",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Relay race",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sack race",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Three legged race",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Egg and spoon",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wheelbarrow race",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Crab walk",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bear crawl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leapfrog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Statues",
        tier: "rare",
        aliases: []
      },
      {
        answer: "What time is it Mr Fox",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Captain may I",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Giant steps",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Baby steps",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scissors",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Umbrella",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red light",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Green light",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Statue",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Freeze",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stuck in the mud",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hospital tag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elbow tag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Partner tag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chain tag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blob",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blob tag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Octopus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "British bulldog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bulldog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crows and cranes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fox and hounds",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hound and hare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Steal the bacon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Protect the president",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Assassin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gotcha",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Senior assassin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water balloon fight",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowball fight",
        tier: "rare",
        aliases: []
      },
      {
        answer: "King of the hill",
        tier: "rare",
        aliases: []
      },
      {
        answer: "King of the mountain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tug of war",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Egg toss",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water balloon toss",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crab soccer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kickball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Two square",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wall ball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Handball",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Butts up",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Punch ball",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Stickball",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Street hockey",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "cardranks",
    text: "Name a playing card",
    answers: [
      {
        answer: "Ace",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ace of spades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ace of hearts",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ace of diamonds",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ace of clubs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King of spades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King of hearts",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King of diamonds",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "King of clubs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Queen",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Queen of spades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Queen of hearts",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Queen of diamonds",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Queen of clubs",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jack",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jack of spades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jack of hearts",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jack of diamonds",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jack of clubs",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Knave",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ten",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Nine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eight",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seven",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Six",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Five",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Four",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Three",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Two",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Deuce",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Joker",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wild card",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spade",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Spades",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heart",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hearts",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Diamond",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Diamonds",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Club",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Clubs",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Face card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Court card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pip card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Number card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trump",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Trump card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wild",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "One eyed jack",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Suicide king",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black lady",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Big joker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Little joker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red joker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black joker",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blank card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Instruction card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rules card",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Score card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Trump indicator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dealer button",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cut card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Burn card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hole card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Community card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flop",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Turn",
        tier: "rare",
        aliases: []
      },
      {
        answer: "River",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pocket cards",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Board",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dead card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Exposed card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Face up",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Face down",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shoe",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Deck",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pack",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Suit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rank",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pip",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spot card",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Honour",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Royal flush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Straight flush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Four of a kind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Full house",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flush",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Straight",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Three of a kind",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Two pair",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "One pair",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "High card",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "zodiac",
    text: "Name a zodiac sign",
    answers: [
      {
        answer: "Aries",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Taurus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gemini",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cancer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Virgo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Libra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Scorpio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sagittarius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Capricorn",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Aquarius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pisces",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Ram",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Bull",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Twins",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Crab",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Lion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Virgin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Scales",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Scorpion",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Archer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Goat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Water Bearer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Fish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ophiuchus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "The Serpent Bearer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fire sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Earth sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Air sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cardinal sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fixed sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mutable sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sun sign",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moon sign",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Rising sign",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Ascendant",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "greek",
    text: "Name a Greek god or goddess",
    answers: [
      {
        answer: "Zeus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hera",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Poseidon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hades",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Demeter",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hestia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Athena",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Apollo",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Artemis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ares",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Aphrodite",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hephaestus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hephaistos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hermes",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dionysus",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Persephone",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hecate",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nike",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Iris",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Helios",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Selene",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eros",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cupid",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hypnos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Thanatos",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Nemesis",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tyche",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fortuna",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hebe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Eileithyia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Asclepius",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Hygieia",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Panacea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Telesphorus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Heracles",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hercules",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Achilles",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Odysseus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Theseus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Perseus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Jason",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Orpheus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Prometheus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Atlas",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cronus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Kronos",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rhea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gaia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gaea",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Uranus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ouranos",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oceanus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tethys",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hyperion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Theia",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coeus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Phoebe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Crius",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Iapetus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Themis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mnemosyne",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Fates",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clotho",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lachesis",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Atropos",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "The Muses",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Calliope",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Clio",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Erato",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Euterpe",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Melpomene",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polyhymnia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Terpsichore",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thalia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Urania",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Graces",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aglaea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Euphrosyne",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Furies",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alecto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Megaera",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tisiphone",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "The Sirens",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Circe",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Calypso",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Medusa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pegasus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cerberus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Chimera",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hydra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Minotaur",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sphinx",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cyclops",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Polyphemus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Argus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Europa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Io",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Danae",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Semele",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alcmene",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leto",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Maia",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Electra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dione",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Metis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thetis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Amphitrite",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Galatea",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Echo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Narcissus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Psyche",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Adonis",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hyacinth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ganymede",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Morpheus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oneiroi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Phobetor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Phantasos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nyx",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Erebus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aether",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hemera",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chaos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tartarus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Phanes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chronos",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ananke",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pontus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thalassa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nereus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Proteus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Triton",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Glaucus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palaemon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Leucothea",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scylla",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charybdis",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Siren",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Harpies",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aello",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ocypete",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Celaeno",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Podarge",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Griffin",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Phoenix",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Centaur",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chiron",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nessus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Satyr",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Silenus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Maenad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bacchante",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nymph",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dryad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Naiad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oceanid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nereid",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Oread",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hamadryad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lampad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aura",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nephele",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pleiades",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hyades",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hesperides",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gorgons",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stheno",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Euryale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Graeae",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Deino",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Enyo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pemphredo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Erinyes",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Keres",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moirai",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horae",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Charites",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Muses",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Asteriae",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Anemoi",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boreas",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Notus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eurus",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Zephyrus",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Auster",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "mammals",
    text: "Name a mammal",
    answers: [
      {
        answer: "Dog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Horse",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cow",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pig",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Sheep",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Goat",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Human",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Person",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monkey",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ape",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gorilla",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chimpanzee",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Orangutan",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gibbon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lemur",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elephant",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Giraffe",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Zebra",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lion",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tiger",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leopard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cheetah",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bear",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wolf",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Fox",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Coyote",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Deer",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Moose",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Elk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Caribou",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bison",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Buffalo",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Camel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Llama",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Alpaca",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rabbit",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hare",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Squirrel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chipmunk",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Beaver",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Otter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Raccoon",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Skunk",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Badger",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Weasel",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ferret",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mink",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marten",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Wolverine",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Seal",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sea lion",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Walrus",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whale",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dolphin",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Porpoise",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Manatee",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Dugong",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hedgehog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mole",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Shrew",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mouse",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rat",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hamster",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gerbil",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Guinea pig",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chinchilla",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Porcupine",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Capybara",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kangaroo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wallaby",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Koala",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wombat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Platypus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Echidna",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tasmanian devil",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Opossum",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Armadillo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sloth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Anteater",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pangolin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aardvark",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hyena",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Meerkat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mongoose",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Panda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red panda",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Okapi",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tapir",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rhino",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hippo",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Warthog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wild boar",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Peccary",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gazelle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Antelope",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Impala",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gnu",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wildebeest",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yak",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Musk ox",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Reindeer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ibex",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mountain goat",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Bighorn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pronghorn",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mule deer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "White tailed deer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Roe deer",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fallow deer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sika",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Axis deer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Musk deer",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chevrotain",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dromedary",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bactrian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Guanaco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vicuna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Donkey",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mule",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quagga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Onager",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kiang",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rhinoceros",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hippopotamus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Boar",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Babirusa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue whale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Humpback",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sperm whale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Orca",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Killer whale",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Beluga",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Narwhal",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sea otter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "River otter",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Muskrat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nutria",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cavy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Degu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lemming",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Prairie dog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Groundhog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Woodchuck",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marmot",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gopher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pocket gopher",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Kangaroo rat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jerboa",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Springhare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pika",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cottontail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jackrabbit",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Snowshoe hare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Arctic hare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flying fox",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fruit bat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Vampire bat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moonrat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Desman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tenrec",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Solenodon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Golden mole",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Elephant shrew",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tamandua",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Possum",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wallaroo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quokka",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pademelon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tree kangaroo",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Quoll",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Numbat",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bandicoot",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Bilby",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Sugar glider",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "reptiles",
    text: "Name a reptile",
    answers: [
      {
        answer: "Snake",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Lizard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Turtle",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tortoise",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crocodile",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Alligator",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Caiman",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gharial",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Iguana",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chameleon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Anole",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Skink",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Monitor",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Komodo dragon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gila monster",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Beaded lizard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Horned lizard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Frilled lizard",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Basilisk",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green iguana",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Marine iguana",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chuckwalla",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Uromastyx",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bearded dragon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blue tongue",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Blue-tongued skink",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leopard gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crested gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tokay gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Day gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "House gecko",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Veiled chameleon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Panther chameleon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Jackson chameleon",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green anole",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Brown anole",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fence lizard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Collared lizard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Whiptail",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Racerunner",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Glass lizard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Slow worm",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Five lined skink",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Western skink",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Alligator lizard",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Garter snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rat snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Corn snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "King snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Milk snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Bull snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gopher snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Pine snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hognose",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ribbon snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Water snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Garter",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Racer",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coachwhip",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Indigo snake",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Python",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ball python",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Burmese python",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Reticulated python",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Anaconda",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Green anaconda",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boa constrictor",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rainbow boa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sand boa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rosy boa",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cobra",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "King cobra",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Coral snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Rattlesnake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Copperhead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cottonmouth",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Water moccasin",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Viper",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Adder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mamba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Black mamba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green mamba",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Taipan",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Death adder",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sea snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Krait",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Boomslang",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Twig snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Egg eating snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blind snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Worm snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Thread snake",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sea turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green sea turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Loggerhead",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Hawksbill",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leatherback",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Olive ridley",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Kemp's ridley",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flatback",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Snapping turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Alligator snapping turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Painted turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Box turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Red eared slider",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Slider",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Map turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Musk turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mud turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Softshell",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Softshell turtle",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Desert tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gopher tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Galapagos tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Aldabra tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sulcata",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Leopard tortoise",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Russian tortoise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hermann's tortoise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Greek tortoise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red footed tortoise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yellow footed tortoise",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nile crocodile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Saltwater crocodile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "American crocodile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Orinoco crocodile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mugger",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dwarf crocodile",
        tier: "rare",
        aliases: []
      },
      {
        answer: "American alligator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chinese alligator",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spectacled caiman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black caiman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yacare",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dwarf caiman",
        tier: "rare",
        aliases: []
      },
      {
        answer: "False gharial",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tuatara",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Amphisbaenian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Worm lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Slowworm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monitor lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Nile monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Savannah monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ackie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crocodile monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Goanna",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Perentie",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lace monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mangrove monitor",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tegu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Argentine tegu",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Caiman lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crocodile lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chinese crocodile lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas horned lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Horny toad",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Thorny devil",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Moloch",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frilled neck lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frilled dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Flying dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Draco",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Jesus lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sailfin lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Water dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chinese water dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Green water dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rankin's dragon",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue tongue skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shingleback",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Bobtail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Stumpy tail",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pink tongue",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Monkey tailed skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Solomon Island skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fire skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sandfish",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Broad headed skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Great Plains skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Gilbert's skink",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Southern alligator lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northern alligator lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas alligator lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Slender glass lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eastern glass lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Island glass lizard",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Scheltopusik",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "European legless lizard",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Mexican beaded lizard",
        tier: "krillion",
        aliases: []
      }
    ]
  },
  {
    id: "amphibians",
    text: "Name an amphibian",
    answers: [
      {
        answer: "Frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Toad",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Salamander",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Newt",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Caecilian",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bullfrog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Leopard frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pickerel frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Wood frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spring peeper",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cricket frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gray tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cope's gray tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Squirrel tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Barking tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pine woods tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bird voiced tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Green tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Cuban tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pacific tree frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Western chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Boreal chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mountain chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Upland chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Little grass frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Ornate chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Southern chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Brimley's chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Illinois chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Strecker's chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Spotted chorus frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Crawfish frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Gopher frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Dusky gopher frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Carpenter frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "River frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Pig frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Mink frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Bronze frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "American bullfrog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Northern leopard frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Southern leopard frog",
        tier: "plankton",
        aliases: []
      },
      {
        answer: "Plains leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Relict leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Chiricahua leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Lowland leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Ramsey Canyon leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tarahumara frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Las Vegas leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Vegas Valley leopard frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Foothill yellow legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mountain yellow legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Sierra Nevada yellow legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cascades frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oregon spotted frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Columbia spotted frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Northern red legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "California red legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Foothill yellow-legged frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Tailed frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coastal tailed frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Rocky Mountain tailed frog",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Eastern spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Western spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Plains spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Couch's spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Great Basin spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Mexican spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Hurter's spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "New Mexico spadefoot",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "American toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Fowler's toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Woodhouse's toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Great Plains toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Texas toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Red spotted toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arizona toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Southwestern toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Arroyo toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Yosemite toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Western toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Boreal toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Canadian toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Houston toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Oak toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Southern toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Gulf Coast toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Coastal plain toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Cane toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Marine toad",
        tier: "tooclever",
        aliases: []
      },
      {
        answer: "Giant toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Colorado River toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Sonoran Desert toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Fire bellied toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Oriental fire bellied toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "European fire bellied toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Yellow bellied toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Midwife toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Natterjack toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Common toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "European green toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "African clawed frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Xenopus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Surinam toad",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pipa",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Glass frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Poison dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Golden poison frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blue poison dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Strawberry poison dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Green and black poison dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Dyeing poison dart frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Phantasmal poison frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Golfodulcean poison frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Splash back poison frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harlequin poison frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mantella",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Golden mantella",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blue jeans frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tomato frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pacman frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Horned frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Ornate horned frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Cranwell's horned frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Budgett's frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Pixie frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "African bullfrog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Goliath frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Titicaca water frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Lake Titicaca frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Paradoxical frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Flying frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Wallace's flying frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Gliding frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mossy frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Vietnamese mossy frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Madagascar tomato frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Golden frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Panamanian golden frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Harlequin frog",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Atelopus",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Tiger salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Spotted salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Marbled salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Jefferson salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Blue spotted salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Mole salamander",
        tier: "schooler",
        aliases: []
      },
      {
        answer: "Long toed salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northwestern salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pacific giant salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "California giant salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cope's giant salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Hellbender",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mudpuppy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Waterdog",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Siren",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Greater siren",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Lesser siren",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dwarf siren",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Amphiuma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Two toed amphiuma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Three toed amphiuma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "One toed amphiuma",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Congo eel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Eastern newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red spotted newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red eft",
        tier: "rare",
        aliases: []
      },
      {
        answer: "California newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rough skinned newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Striped newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black spotted newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Fire belly newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Chinese fire belly newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Japanese fire belly newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spanish ribbed newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Alpine newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Smooth newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Palmate newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Great crested newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Marbled newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Italian crested newt",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Axolotl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mexican axolotl",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Olm",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Proteus",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Texas blind salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Georgia blind salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tennessee cave salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Grotto salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Spring salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Red salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mud salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Dusky salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mountain dusky salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seal salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Black bellied salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northern dusky salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Southern dusky salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Allegheny mountain dusky",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Imitator salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Pygmy salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ocoee salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Blue Ridge two lined",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Southern two lined",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northern two lined",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Three lined salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Four toed salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Redback salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Slimy salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Zigzag salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Green salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Yonahlossee salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Wehrle's salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cheat Mountain salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cow Knob salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Peaks of Otter salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Shenandoah salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Big Levels salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Weller's salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Tellico salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Junaluska salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Crevice salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Southern zigzag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northern zigzag",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Western slimy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Northern slimy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "White spotted slimy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Atlantic Coast slimy",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Cumberland Plateau salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Seepage salamander",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Ringed caecilian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Rubber eel",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Aquatic caecilian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Mexican burrowing caecilian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Sao Tome caecilian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Frigate Island caecilian",
        tier: "rare",
        aliases: []
      },
      {
        answer: "Purple frog",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Pig nosed frog",
        tier: "deepcut",
        aliases: []
      },
      {
        answer: "Nasikabatrachus",
        tier: "krillion",
        aliases: []
      }
    ]
  }
];

function hash(text) {
  let value = 2166136261;
  for (const char of text) {
    value ^= char.charCodeAt(0);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function rankPrompts(seed, prompts) {
  return prompts
    .map((prompt, index) => ({ prompt, rank: hash(`${seed}:${prompt.id}:${index}`) }))
    .sort((a, b) => a.rank - b.rank || a.prompt.id.localeCompare(b.prompt.id))
    .map(({ prompt }) => prompt);
}

function pickPrompts(seed, recentIds = []) {
  const recent = new Set(recentIds);
  const fresh = rankPrompts(seed, BANK.filter((prompt) => !recent.has(prompt.id)));
  const stale = rankPrompts(seed + ':recent', BANK.filter((prompt) => recent.has(prompt.id)));
  const chosen = [];
  const seen = new Set();
  for (const prompt of [...fresh, ...stale]) {
    if (seen.has(prompt.id)) continue;
    seen.add(prompt.id);
    chosen.push(structuredClone(prompt));
    if (chosen.length === 7) break;
  }
  return chosen;
}

export function dayNumberFor(date) {
  return Math.floor((Date.parse(date) - Date.parse('2026-07-16')) / 86400000) + 1;
}

export function buildPuzzle(date, salt = '', recentIds = []) {
  return {
    date,
    dayNumber: dayNumberFor(date),
    source: BANK_SOURCE,
    bankVersion: BANK_VERSION,
    sample: false,
    prompts: pickPrompts(`${date}:${salt}`, recentIds),
  };
}

export function puzzleIsCurrent(puzzle) {
  const ids = puzzle?.prompts?.map((prompt) => prompt.id) || [];
  return puzzle?.source === BANK_SOURCE && puzzle?.bankVersion === BANK_VERSION && Array.isArray(puzzle.prompts) && puzzle.prompts.length === 7 && new Set(ids).size === 7;
}
