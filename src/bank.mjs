// Independently assembled local puzzle bank. No R2 bucket and no reference sync.
export const BANK_SOURCE = "Micah's Krillion local bank";
export const BANK_VERSION = 1;

const TIERS_FOR = (index, total) => {
  if (index === total - 1) return 'krillion';
  if (index >= total - 3) return 'deepcut';
  if (index >= Math.ceil(total * 0.62)) return 'rare';
  if (index >= Math.ceil(total * 0.38)) return 'schooler';
  if (index >= Math.ceil(total * 0.18)) return 'tooclever';
  return 'plankton';
};

const entry = (answer, aliases = []) => ({ answer, aliases });

function pack(id, text, answers) {
  return {
    id,
    text,
    answers: answers.map((item, index) => {
      const answer = typeof item === 'string' ? item : item.answer;
      const aliases = typeof item === 'string' ? [] : item.aliases || [];
      return { answer, tier: TIERS_FOR(index, answers.length), aliases };
    }),
  };
}

export const BANK = [
  pack('planets', 'Name a planet in the Solar System', ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']),
  pack('months', 'Name a month of the year', ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']),
  pack('weekdays', 'Name a day of the week', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
  pack('chess', 'Name a chess piece', [entry('Pawn', ['pawns']), entry('Knight', ['horse']), entry('Bishop'), entry('Rook', ['castle']), entry('Queen'), entry('King')]),
  pack('continents', 'Name a continent', ['Asia', 'Africa', 'Europe', 'North America', 'South America', 'Australia', 'Antarctica']),
  pack('oceans', 'Name an ocean', ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Southern Ocean', 'Arctic Ocean'].map((name) => entry(name, [name.replace(' Ocean', '')]))),
  pack('colors', 'Name a color', ['Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'Pink', 'Brown', 'Black', 'White', 'Gray', 'Grey', 'Gold', 'Silver', 'Teal', 'Navy', 'Maroon', 'Beige', 'Ivory', 'Turquoise', 'Magenta', 'Violet', 'Indigo', 'Cyan', 'Lavender']),
  pack('pizza', 'Name a pizza topping', ['Pepperoni', 'Mushroom', 'Onion', 'Sausage', 'Bacon', 'Olive', 'Pepper', 'Ham', 'Pineapple', 'Spinach', 'Tomato', 'Garlic', 'Basil', 'Chicken', 'Anchovy', 'Jalapeno', 'Artichoke', 'Broccoli', 'Corn', 'Feta', 'Ricotta', 'Prosciutto', 'Salami', 'Arugula', 'Pesto']),
  pack('instruments', 'Name a musical instrument', ['Piano', 'Guitar', 'Violin', 'Drums', 'Flute', 'Trumpet', 'Saxophone', 'Cello', 'Clarinet', 'Harp', 'Trombone', 'Tuba', 'Oboe', 'Bassoon', 'Banjo', 'Ukulele', 'Harmonica', 'Accordion', 'Xylophone', 'Tambourine', 'Bagpipes', 'Mandolin', 'Organ', 'Recorder', 'Viola']),
  pack('states', 'Name a U.S. state', ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming']),
  pack('trees', 'Name a type of tree', ['Oak', 'Maple', 'Pine', 'Birch', 'Willow', 'Cedar', 'Spruce', 'Fir', 'Elm', 'Ash', 'Beech', 'Cherry', 'Apple', 'Palm', 'Redwood', 'Sequoia', 'Aspen', 'Walnut', 'Hickory', 'Cypress', 'Magnolia', 'Dogwood', 'Sycamore', 'Poplar', 'Juniper', 'Hemlock', 'Alder', 'Chestnut', 'Olive', 'Baobab']),
  pack('board', 'Name a board game', ['Chess', 'Checkers', 'Monopoly', 'Scrabble', 'Clue', 'Risk', entry('Sorry', ['sorry!']), 'Battleship', 'Connect Four', 'Candy Land', 'Chutes and Ladders', 'Game of Life', 'Trouble', 'Operation', 'Twister', 'Catan', 'Ticket to Ride', 'Pandemic', 'Azul', 'Carcassonne', 'Codenames', 'Uno', 'Jenga', 'Backgammon', 'Go', 'Mahjong', 'Stratego', 'Sequence', 'Yahtzee']),
  pack('breakfast', 'Name a breakfast food', ['Eggs', 'Toast', 'Bacon', 'Pancakes', 'Waffles', 'Oatmeal', 'Cereal', 'Yogurt', 'Bagel', 'Muffin', 'Granola', 'Fruit', 'Sausage', 'Hash browns', 'Omelet', 'Crepe', 'Biscuit', 'Grits', 'French toast', 'Smoothie', 'Croissant', 'Donut', 'Porridge', 'Breakfast burrito', 'Avocado toast']),
  pack('olympic', 'Name an Olympic sport', ['Swimming', 'Gymnastics', 'Track', 'Soccer', 'Basketball', 'Volleyball', 'Tennis', 'Boxing', 'Wrestling', 'Rowing', 'Cycling', 'Diving', 'Fencing', 'Archery', 'Judo', 'Taekwondo', 'Weightlifting', 'Surfing', 'Skateboarding', 'Golf', 'Rugby', 'Handball', 'Badminton', 'Table tennis', 'Sailing', 'Equestrian', 'Triathlon', 'Water polo', 'Canoeing', 'Climbing']),
  pack('dogs', 'Name a dog breed', ['Labrador', 'Poodle', 'Beagle', 'Bulldog', 'Boxer', 'Husky', 'Corgi', 'Dachshund', 'Pug', 'Collie', 'Dalmatian', 'Rottweiler', 'Chihuahua', 'Shiba Inu', 'Great Dane', 'Greyhound', 'Whippet', 'Akita', 'Mastiff', 'Terrier', 'Spaniel', 'Retriever', 'Shepherd', 'Doberman', 'Bernese', 'Maltese', 'Papillon', 'Bloodhound', 'Newfoundland', 'Pointer']),
  pack('pasta', 'Name a type of pasta', ['Spaghetti', 'Penne', 'Fettuccine', 'Rigatoni', 'Linguine', 'Macaroni', 'Farfalle', 'Ravioli', 'Lasagna', 'Rotini', 'Orzo', 'Fusilli', 'Angel hair', 'Ziti', 'Gnocchi', 'Tortellini', 'Cannelloni', 'Tagliatelle', 'Bucatini', 'Orecchiette', 'Cavatappi', 'Manicotti', 'Pappardelle', 'Vermicelli', 'Ditalini']),
  pack('vegetables', 'Name a vegetable', ['Carrot', 'Broccoli', 'Spinach', 'Potato', 'Onion', 'Tomato', 'Pepper', 'Cucumber', 'Lettuce', 'Celery', 'Corn', 'Peas', 'Bean', 'Cabbage', 'Cauliflower', 'Zucchini', 'Eggplant', 'Asparagus', 'Kale', 'Radish', 'Beet', 'Squash', 'Pumpkin', 'Artichoke', 'Leek', 'Garlic', 'Mushroom', 'Brussels sprout', 'Sweet potato', 'Turnip']),
  pack('fruits', 'Name a fruit', ['Apple', 'Banana', 'Orange', 'Grape', 'Strawberry', 'Blueberry', 'Mango', 'Pineapple', 'Peach', 'Pear', 'Cherry', 'Watermelon', 'Lemon', 'Lime', 'Kiwi', 'Plum', 'Apricot', 'Raspberry', 'Blackberry', 'Cantaloupe', 'Honeydew', 'Papaya', 'Guava', 'Fig', 'Date', 'Pomegranate', 'Coconut', 'Grapefruit', 'Cranberry', 'Passion fruit']),
  pack('farm', 'Name a farm animal', ['Cow', 'Pig', 'Horse', 'Sheep', 'Goat', 'Chicken', 'Duck', 'Turkey', 'Goose', 'Donkey', 'Llama', 'Alpaca', 'Rabbit', 'Rooster', 'Ox', 'Mule', 'Hen', 'Calf', 'Lamb', 'Pony']),
  pack('zoo', 'Name a zoo animal', ['Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Monkey', 'Gorilla', 'Panda', 'Kangaroo', 'Penguin', 'Hippo', 'Rhino', 'Leopard', 'Cheetah', 'Bear', 'Wolf', 'Camel', 'Flamingo', 'Koala', 'Otter', 'Seal', 'Walrus', 'Hyena', 'Jaguar', 'Orangutan', 'Lemur', 'Meerkat', 'Sloth', 'Peacock', 'Crocodile']),
  pack('appliances', 'Name a kitchen appliance', ['Oven', 'Stove', 'Microwave', 'Refrigerator', 'Toaster', 'Blender', 'Mixer', 'Dishwasher', 'Freezer', 'Kettle', 'Coffee maker', 'Air fryer', 'Slow cooker', 'Food processor', 'Rice cooker', 'Grill', 'Waffle iron', 'Juicer', 'Garbage disposal', 'Range hood', 'Ice maker', 'Toaster oven', 'Immersion blender', 'Pressure cooker', 'Bread machine']),
  pack('weather', 'Name a kind of weather', ['Rain', 'Snow', 'Wind', 'Fog', 'Hail', 'Sleet', 'Thunder', 'Lightning', 'Sunshine', 'Clouds', 'Storm', 'Hurricane', 'Tornado', 'Blizzard', 'Drizzle', 'Frost', 'Heat wave', 'Breeze', 'Mist', 'Cyclone', 'Monsoon', 'Drought', 'Rainbow', 'Overcast', 'Humid']),
  pack('shapes', 'Name a geometric shape', ['Circle', 'Square', 'Triangle', 'Rectangle', 'Oval', 'Pentagon', 'Hexagon', 'Octagon', 'Diamond', 'Star', 'Cube', 'Sphere', 'Cylinder', 'Cone', 'Pyramid', 'Trapezoid', 'Parallelogram', 'Rhombus', 'Semicircle', 'Heart', 'Crescent', 'Prism', 'Torus', 'Heptagon', 'Nonagon']),
  pack('languages', 'Name a programming language', ['Python', 'JavaScript', 'Java', 'C', 'C++', 'C#', 'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'PHP', 'TypeScript', 'SQL', 'R', 'Perl', 'Scala', 'Lua', 'Haskell', 'Elixir', 'Dart', 'MATLAB', 'Julia', 'Fortran', 'COBOL', 'Lisp', 'Assembly', 'Bash', 'Objective-C', 'Scratch']),
  pack('shakespeare', 'Name a Shakespeare play', ['Hamlet', 'Macbeth', 'Othello', 'King Lear', 'Romeo and Juliet', 'Julius Caesar', 'The Tempest', 'Twelfth Night', 'A Midsummer Night\'s Dream', 'Much Ado About Nothing', 'As You Like It', 'The Merchant of Venice', 'Henry V', 'Richard III', 'Antony and Cleopatra', 'Coriolanus', 'The Comedy of Errors', 'Measure for Measure', 'The Winter\'s Tale', 'Cymbeline', 'Titus Andronicus', 'Love\'s Labour\'s Lost', 'The Taming of the Shrew', 'All\'s Well That Ends Well', 'Henry IV']),
  pack('dance', 'Name a dance style', ['Ballet', 'Hip hop', 'Salsa', 'Tango', 'Waltz', 'Jazz', 'Tap', 'Swing', 'Breakdance', 'Contemporary', 'Ballroom', 'Flamenco', 'Foxtrot', 'Cha cha', 'Rumba', 'Samba', 'Merengue', 'Line dance', 'Square dance', 'Irish dance', 'Belly dance', 'Krump', 'House', 'Vogue', 'Polka']),
  pack('cards', 'Name a card game', ['Poker', 'Blackjack', 'Bridge', 'Solitaire', 'Go Fish', 'Crazy Eights', 'Hearts', 'Spades', 'Rummy', 'Gin rummy', 'Uno', 'War', 'Old Maid', 'Canasta', 'Euchre', 'Pinochle', 'Baccarat', 'Speed', 'Egyptian Ratscrew', 'President', 'Golf', 'Memory']),
  pack('organs', 'Name a human organ', ['Heart', 'Brain', 'Lung', 'Liver', 'Kidney', 'Stomach', 'Skin', 'Pancreas', 'Spleen', 'Bladder', 'Intestine', 'Gallbladder', 'Thyroid', 'Esophagus', 'Appendix', 'Uterus', 'Ovary', 'Prostate', 'Tongue', 'Diaphragm', 'Colon', 'Thymus', 'Tonsil', 'Bone marrow', 'Eye']),
];

function hash(text) {
  let value = 2166136261;
  for (const char of text) {
    value ^= char.charCodeAt(0);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function pickPrompts(seed) {
  const order = BANK.map((prompt, index) => ({ prompt, rank: hash(`${seed}:${prompt.id}:${index}`) }));
  order.sort((a, b) => a.rank - b.rank || a.prompt.id.localeCompare(b.prompt.id));
  return order.slice(0, 7).map(({ prompt }) => structuredClone(prompt));
}

export function dayNumberFor(date) {
  return Math.floor((Date.parse(date) - Date.parse('2026-07-16')) / 86400000) + 1;
}

export function buildPuzzle(date, salt = '') {
  return {
    date,
    dayNumber: dayNumberFor(date),
    source: BANK_SOURCE,
    bankVersion: BANK_VERSION,
    sample: false,
    prompts: pickPrompts(`${date}:${salt}`),
  };
}

export function puzzleIsCurrent(puzzle) {
  return puzzle?.source === BANK_SOURCE && puzzle?.bankVersion === BANK_VERSION && Array.isArray(puzzle.prompts) && puzzle.prompts.length === 7;
}
