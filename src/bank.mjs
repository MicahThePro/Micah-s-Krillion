// Independently assembled local puzzle bank. No R2 bucket and no reference sync.
export const BANK_SOURCE = "Micah's Krillion local bank";
export const BANK_VERSION = 3;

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
  pack('colors', 'Name a color', ['Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'Pink', 'Brown', 'Black', 'White', 'Gray', 'Grey', 'Gold', 'Silver', 'Teal', 'Navy', 'Maroon', 'Beige', 'Ivory', 'Turquoise', 'Magenta', 'Violet', 'Indigo', 'Cyan', 'Lavender', 'Coral', 'Crimson', 'Scarlet', 'Olive', 'Mint', 'Peach', 'Tan', 'Khaki', 'Burgundy', 'Lilac', 'Aqua', 'Mustard', 'Charcoal', 'Copper', 'Bronze']),
  pack('pizza', 'Name a pizza topping', ['Pepperoni', 'Mushroom', 'Onion', 'Sausage', 'Bacon', 'Olive', 'Pepper', 'Ham', 'Pineapple', 'Spinach', 'Tomato', 'Garlic', 'Basil', 'Chicken', 'Anchovy', 'Jalapeno', 'Artichoke', 'Broccoli', 'Corn', 'Feta', 'Ricotta', 'Prosciutto', 'Salami', 'Arugula', 'Pesto', 'Mozzarella', 'Pepperoncini', 'Sundried tomato', 'Meatball', 'Eggplant', 'Zucchini', 'Oregano', 'Parmesan', 'Gorgonzola', 'Capicola', 'Chorizo', 'Kale', 'Roasted pepper', 'Red onion', 'Green olive']),
  pack('instruments', 'Name a musical instrument', ['Piano', 'Guitar', 'Violin', 'Drums', 'Flute', 'Trumpet', 'Saxophone', 'Cello', 'Clarinet', 'Harp', 'Trombone', 'Tuba', 'Oboe', 'Bassoon', 'Banjo', 'Ukulele', 'Harmonica', 'Accordion', 'Xylophone', 'Tambourine', 'Bagpipes', 'Mandolin', 'Organ', 'Recorder', 'Viola', 'Double bass', 'French horn', 'Piccolo', 'Timpani', 'Marimba', 'Bongo', 'Conga', 'Sitar', 'Lute', 'Harpsichord', 'Synthesizer', 'Triangle', 'Castanets', 'Didgeridoo']),
  pack('states', 'Name a U.S. state', ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming']),
  pack('trees', 'Name a type of tree', ['Oak', 'Maple', 'Pine', 'Birch', 'Willow', 'Cedar', 'Spruce', 'Fir', 'Elm', 'Ash', 'Beech', 'Cherry', 'Apple', 'Palm', 'Redwood', 'Sequoia', 'Aspen', 'Walnut', 'Hickory', 'Cypress', 'Magnolia', 'Dogwood', 'Sycamore', 'Poplar', 'Juniper', 'Hemlock', 'Alder', 'Chestnut', 'Olive', 'Baobab', 'Larch', 'Yew', 'Holly', 'Hazel', 'Pecan', 'Teak', 'Mahogany', 'Ebony', 'Banyan', 'Ginkgo', 'Cottonwood', 'Locust', 'Sassafras']),
  pack('board', 'Name a board game', ['Chess', 'Checkers', 'Monopoly', 'Scrabble', 'Clue', 'Risk', entry('Sorry', ['sorry!']), 'Battleship', 'Connect Four', 'Candy Land', 'Chutes and Ladders', 'Game of Life', 'Trouble', 'Operation', 'Catan', 'Ticket to Ride', 'Pandemic', 'Azul', 'Carcassonne', 'Codenames', 'Backgammon', 'Go', 'Mahjong', 'Stratego', 'Sequence', 'Mouse Trap', 'Guess Who', 'Dominion', 'Wingspan', 'Splendor', 'Othello', 'Mancala', 'Ludo', 'Chinese Checkers', 'Parcheesi', 'Hive', 'Patchwork', 'Kingdomino', 'Agricola', 'Puerto Rico']),
  pack('breakfast', 'Name a breakfast food', ['Eggs', 'Toast', 'Bacon', 'Pancakes', 'Waffles', 'Oatmeal', 'Cereal', 'Yogurt', 'Bagel', 'Muffin', 'Granola', 'Fruit', 'Sausage', 'Hash browns', 'Omelet', 'Crepe', 'Biscuit', 'Grits', 'French toast', 'Smoothie', 'Croissant', 'Donut', 'Porridge', 'Breakfast burrito', 'Avocado toast', 'English muffin', 'Hash', 'Congee', 'Chilaquiles', 'Breakfast sandwich', 'Fruit salad', 'Cottage cheese', 'Smoked salmon', 'Pancake', 'Waffle', 'Bagel sandwich', 'Granola bar', 'Breakfast taco', 'Belgian waffle', 'Cinnamon roll']),
  pack('olympic', 'Name an Olympic sport', ['Swimming', 'Gymnastics', 'Track', 'Soccer', 'Basketball', 'Volleyball', 'Tennis', 'Boxing', 'Wrestling', 'Rowing', 'Cycling', 'Diving', 'Fencing', 'Archery', 'Judo', 'Taekwondo', 'Weightlifting', 'Surfing', 'Skateboarding', 'Golf', 'Rugby', 'Handball', 'Badminton', 'Table tennis', 'Sailing', 'Equestrian', 'Triathlon', 'Water polo', 'Canoeing', 'Climbing', 'Ice hockey', 'Figure skating', 'Speed skating', 'Alpine skiing', 'Snowboarding', 'Biathlon', 'Curling', 'Bobsled', 'Luge', 'Skeleton', 'Field hockey', 'Baseball', 'Softball', 'Karate', 'Breaking']),
  pack('dogs', 'Name a dog breed', ['Labrador', 'Poodle', 'Beagle', 'Bulldog', 'Boxer', 'Husky', 'Corgi', 'Dachshund', 'Pug', 'Collie', 'Dalmatian', 'Rottweiler', 'Chihuahua', 'Shiba Inu', 'Great Dane', 'Greyhound', 'Whippet', 'Akita', 'Mastiff', 'Terrier', 'Spaniel', 'Retriever', 'Shepherd', 'Doberman', 'Bernese', 'Maltese', 'Papillon', 'Bloodhound', 'Newfoundland', 'Pointer', 'Golden Retriever', 'German Shepherd', 'Border Collie', 'Australian Shepherd', 'Saint Bernard', 'Basset Hound', 'Chow Chow', 'Shih Tzu', 'Boston Terrier', 'Great Pyrenees', 'Weimaraner', 'Vizsla', 'Samoyed', 'Cane Corso', 'Bull Terrier']),
  pack('pasta', 'Name a type of pasta', ['Spaghetti', 'Penne', 'Fettuccine', 'Rigatoni', 'Linguine', 'Macaroni', 'Farfalle', 'Ravioli', 'Lasagna', 'Rotini', 'Orzo', 'Fusilli', 'Angel hair', 'Ziti', 'Gnocchi', 'Tortellini', 'Cannelloni', 'Tagliatelle', 'Bucatini', 'Orecchiette', 'Cavatappi', 'Manicotti', 'Pappardelle', 'Vermicelli', 'Ditalini', 'Campanelle', 'Gemelli', 'Radiatori', 'Conchiglie', 'Capellini', 'Mafaldine', 'Paccheri', 'Strozzapreti', 'Tortiglioni', 'Acini di pepe', 'Cavatelli', 'Garganelli', 'Mezze maniche', 'Tonnarelli', 'Agnolotti']),
  pack('vegetables', 'Name a vegetable', ['Carrot', 'Broccoli', 'Spinach', 'Potato', 'Onion', 'Tomato', 'Pepper', 'Cucumber', 'Lettuce', 'Celery', 'Corn', 'Peas', 'Bean', 'Cabbage', 'Cauliflower', 'Zucchini', 'Eggplant', 'Asparagus', 'Kale', 'Radish', 'Beet', 'Squash', 'Pumpkin', 'Artichoke', 'Leek', 'Garlic', 'Mushroom', 'Brussels sprout', 'Sweet potato', 'Turnip', 'Parsnip', 'Okra', 'Bok choy', 'Arugula', 'Collard greens', 'Swiss chard', 'Fennel', 'Shallot', 'Scallion', 'Yam', 'Rutabaga', 'Kohlrabi', 'Watercress', 'Endive', 'Radicchio']),
  pack('fruits', 'Name a fruit', ['Apple', 'Banana', 'Orange', 'Grape', 'Strawberry', 'Blueberry', 'Mango', 'Pineapple', 'Peach', 'Pear', 'Cherry', 'Watermelon', 'Lemon', 'Lime', 'Kiwi', 'Plum', 'Apricot', 'Raspberry', 'Blackberry', 'Cantaloupe', 'Honeydew', 'Papaya', 'Guava', 'Fig', 'Date', 'Pomegranate', 'Coconut', 'Grapefruit', 'Cranberry', 'Passion fruit', 'Nectarine', 'Tangerine', 'Clementine', 'Persimmon', 'Dragon fruit', 'Lychee', 'Starfruit', 'Jackfruit', 'Plantain', 'Kumquat', 'Gooseberry', 'Mulberry', 'Boysenberry', 'Currant', 'Avocado']),
  pack('farm', 'Name a farm animal', ['Cow', 'Pig', 'Horse', 'Sheep', 'Goat', 'Chicken', 'Duck', 'Turkey', 'Goose', 'Donkey', 'Llama', 'Alpaca', 'Rabbit', 'Rooster', 'Ox', 'Mule', 'Hen', 'Calf', 'Lamb', 'Pony', 'Bull', 'Steer', 'Ram', 'Ewe', 'Sow', 'Boar', 'Colt', 'Foal', 'Chick', 'Duckling', 'Guinea fowl', 'Peafowl', 'Yak', 'Water buffalo', 'Highland cow', 'Billy goat', 'Nanny goat', 'Barn cat', 'Farm dog', 'Guinea pig']),
  pack('zoo', 'Name a zoo animal', ['Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Monkey', 'Gorilla', 'Panda', 'Kangaroo', 'Penguin', 'Hippo', 'Rhino', 'Leopard', 'Cheetah', 'Bear', 'Wolf', 'Camel', 'Flamingo', 'Koala', 'Otter', 'Seal', 'Walrus', 'Hyena', 'Jaguar', 'Orangutan', 'Lemur', 'Meerkat', 'Sloth', 'Peacock', 'Crocodile', 'Polar bear', 'Red panda', 'Chimpanzee', 'Snow leopard', 'Okapi', 'Tapir', 'Anteater', 'Warthog', 'Gazelle', 'Bison', 'Moose', 'Alligator', 'Toucan', 'Hornbill', 'Sea lion']),
  pack('appliances', 'Name a kitchen appliance', ['Oven', 'Stove', 'Microwave', 'Refrigerator', 'Toaster', 'Blender', 'Mixer', 'Dishwasher', 'Freezer', 'Kettle', 'Coffee maker', 'Air fryer', 'Slow cooker', 'Food processor', 'Rice cooker', 'Grill', 'Waffle iron', 'Juicer', 'Garbage disposal', 'Range hood', 'Ice maker', 'Toaster oven', 'Immersion blender', 'Pressure cooker', 'Bread machine', 'Stand mixer', 'Hand mixer', 'Espresso machine', 'Electric kettle', 'Deep fryer', 'Griddle', 'Panini press', 'Dehydrator', 'Sous vide', 'Wine fridge', 'Trash compactor', 'Induction cooktop', 'Meat slicer', 'Ice cream maker', 'Popcorn maker']),
  pack('weather', 'Name a kind of weather', ['Rain', 'Snow', 'Wind', 'Fog', 'Hail', 'Sleet', 'Thunderstorm', 'Lightning', 'Sunshine', 'Clouds', 'Storm', 'Hurricane', 'Tornado', 'Blizzard', 'Drizzle', 'Frost', 'Heat wave', 'Breeze', 'Mist', 'Cyclone', 'Monsoon', 'Overcast', 'Freezing rain', 'Downpour', 'Flurry', 'Squall', 'Gale', 'Whiteout', 'Cold snap', 'Thunder', 'Shower', 'Sunny', 'Cloudy', 'Windy', 'Icy', 'Graupel', 'Waterspout', 'Dust storm', 'Hailstorm']),
  pack('shapes', 'Name a geometric shape', ['Circle', 'Square', 'Triangle', 'Rectangle', 'Oval', 'Pentagon', 'Hexagon', 'Octagon', 'Diamond', 'Star', 'Cube', 'Sphere', 'Cylinder', 'Cone', 'Pyramid', 'Trapezoid', 'Parallelogram', 'Rhombus', 'Semicircle', 'Ellipse', 'Kite', 'Crescent', 'Prism', 'Torus', 'Heptagon', 'Nonagon', 'Decagon', 'Trapezium', 'Annulus', 'Tetrahedron', 'Octahedron', 'Dodecahedron', 'Icosahedron', 'Hemisphere', 'Cuboid', 'Scalene triangle', 'Isosceles triangle', 'Equilateral triangle', 'Right triangle', 'Sector']),
  pack('languages', 'Name a programming language', [entry('Python'), entry('JavaScript', ['js']), entry('Java'), entry('C'), entry('C++', ['cpp', 'c plus plus']), entry('C#', ['csharp', 'c sharp']), entry('Ruby'), entry('Go', ['golang']), entry('Rust'), entry('Swift'), entry('Kotlin'), entry('PHP'), entry('TypeScript', ['ts']), entry('SQL'), entry('R'), entry('Perl'), entry('Scala'), entry('Lua'), entry('Haskell'), entry('Elixir'), entry('Dart'), entry('MATLAB'), entry('Julia'), entry('Fortran'), entry('COBOL'), entry('Lisp'), entry('Assembly'), entry('Bash'), entry('Objective-C'), entry('Scratch'), entry('F#', ['fsharp', 'f sharp']), entry('Visual Basic'), entry('Groovy'), entry('Clojure'), entry('Erlang'), entry('Prolog'), entry('Scheme'), entry('Pascal'), entry('Delphi'), entry('Ada'), entry('Solidity'), entry('Zig')]),
  pack('shakespeare', 'Name a Shakespeare play', ['Hamlet', 'Macbeth', 'Othello', 'King Lear', 'Romeo and Juliet', 'Julius Caesar', 'The Tempest', 'Twelfth Night', 'A Midsummer Night\'s Dream', 'Much Ado About Nothing', 'As You Like It', 'The Merchant of Venice', 'Henry V', 'Richard III', 'Antony and Cleopatra', 'Coriolanus', 'The Comedy of Errors', 'Measure for Measure', 'The Winter\'s Tale', 'Cymbeline', 'Titus Andronicus', 'Love\'s Labour\'s Lost', 'The Taming of the Shrew', 'All\'s Well That Ends Well', 'Henry IV', 'Henry VI', 'Richard II', 'King John', 'Henry VIII', 'Pericles', 'Two Gentlemen of Verona', 'Troilus and Cressida', 'Timon of Athens', 'Merry Wives of Windsor', 'Two Noble Kinsmen', 'Edward III', 'Sir Thomas More', 'Cardenio']),
  pack('dance', 'Name a dance style', ['Ballet', 'Hip hop', 'Salsa', 'Tango', 'Waltz', 'Jazz', 'Tap', 'Swing', 'Breakdance', 'Contemporary', 'Ballroom', 'Flamenco', 'Foxtrot', 'Cha cha', 'Rumba', 'Samba', 'Merengue', 'Line dance', 'Square dance', 'Irish dance', 'Belly dance', 'Krump', 'House', 'Vogue', 'Polka', 'Disco', 'Hula', 'Jive', 'Quickstep', 'Paso doble', 'Charleston', 'Lindy hop', 'Bachata', 'Kizomba', 'Capoeira', 'Kathak', 'Bharatanatyam', 'Haka', 'Morris dance', 'Contra dance']),
  pack('cards', 'Name a card game', ['Poker', 'Blackjack', 'Bridge', 'Solitaire', 'Go Fish', 'Crazy Eights', 'Hearts', 'Spades', 'Rummy', 'Gin rummy', 'Uno', 'War', 'Old Maid', 'Canasta', 'Euchre', 'Pinochle', 'Baccarat', 'Speed', 'Egyptian Ratscrew', 'President', 'Golf', 'Memory', 'Slapjack', 'Snap', 'Texas hold em', 'Omaha', 'Stud', 'Cribbage', 'Klondike', 'Spider', 'FreeCell', 'Palace', 'Bullshit', 'Spoons', 'Kemps', 'Pitch', 'Cassino', 'Whist', 'Oh hell']),
  pack('organs', 'Name a human organ', ['Heart', 'Brain', 'Lung', 'Liver', 'Kidney', 'Stomach', 'Skin', 'Pancreas', 'Spleen', 'Bladder', 'Intestine', 'Gallbladder', 'Thyroid', 'Esophagus', 'Appendix', 'Uterus', 'Ovary', 'Prostate', 'Tongue', 'Diaphragm', 'Colon', 'Thymus', 'Tonsil', 'Bone marrow', 'Eye', 'Small intestine', 'Large intestine', 'Pituitary', 'Adrenal gland', 'Ureter', 'Urethra', 'Trachea', 'Bronchus', 'Larynx', 'Pharynx', 'Testis', 'Placenta', 'Retina', 'Cornea', 'Eardrum']),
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
