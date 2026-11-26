/* Generates db.json for json-server.
 * Data is deterministic (seeded random), but dates are relative to "today",
 * so run `npm run db:reset` before each workshop session to get fresh "today" orders.
 */
const fs = require('fs');
const path = require('path');

let seed = 20261125;
function rand() {
  // mulberry32
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const int = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const chance = (p) => rand() < p;
const round2 = (n) => Math.round(n * 100) / 100;
const pad = (n, l = 2) => String(n).padStart(l, '0');

const NOW = new Date();
// data starts on the first day of the month two months ago, so every month in Finance is complete (except the current one)
const DATA_START = new Date(NOW.getFullYear(), NOW.getMonth() - 2, 1);
const DAYS_OF_DATA = Math.round((new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()) - DATA_START) / 86400000);
function daysAgo(d) {
  if (d === 0) return new Date(NOW.getTime() - int(3, 180) * 60000).toISOString();
  const dt = new Date(NOW);
  dt.setDate(dt.getDate() - d);
  dt.setHours(int(11, 22), int(0, 59), int(0, 59), 0);
  return dt.toISOString();
}

// ---------------------------------------------------------------- reference data
const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Lisa', 'Daniel', 'Nancy', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle', 'Kevin', 'Amanda', 'Brian', 'Melissa', 'Lucas', 'Sofia', 'Mateo', 'Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Mia', 'Marco', 'Giulia', 'Luca', 'Chiara', 'Piotr', 'Zofia', 'Jakub', 'Maja', 'Hiroshi', 'Yuki', 'Ahmed', 'Fatima', 'Carlos', 'Lucia', 'Pierre', 'Camille', 'Sven', 'Ingrid', 'Dmitri', 'Anastasia', 'Maximilian-Alexander', 'Bartholomew'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Bianchi', 'Romano', 'Colombo', 'Ricci', 'Marino', 'Greco', 'Bruno', 'Gallo', 'Conti', 'De Luca', 'Nowak', 'Kowalczyk', 'Schmidt', 'Schneider', 'Fischer', 'Dubois', 'Laurent', 'Jensen', 'Ivanov', 'Tanaka', 'Kim', 'Chen', "O'Brien", 'McAllister-Fitzgerald', 'Vanderbilt-Montgomery', 'Papadopoulos-Konstantinou'];
const streets = ['Maple Street', 'Oak Avenue', 'Pine Road', 'Cedar Lane', 'Elm Street', 'Washington Boulevard', 'Lake View Drive', 'Sunset Boulevard', 'Hillcrest Avenue', 'Park Lane', 'Main Street', 'Church Street', 'Highland Avenue', 'Riverside Drive', 'Mill Road', 'Spring Garden Street', 'Chestnut Street', 'Willow Way', 'Broadway', 'Market Street', 'Bridge Street', 'North Harbor Industrial Park Access Road', 'Via Roma', 'Corso Vittorio Emanuele II'];
const cityNames = ['Springfield', 'Riverside', 'Franklin', 'Greenville', 'Bristol', 'Clinton', 'Fairview', 'Salem', 'Madison', 'Georgetown', 'Arlington', 'Ashland', 'Burlington', 'Manchester', 'Milton', 'Oxford', 'Clayton', 'Dayton', 'Lexington', 'Milford', 'Winchester', 'Auburn', 'Bloomington', 'Cleveland', 'Columbia', 'Dover', 'Hudson', 'Jackson', 'Kingston', 'Lebanon', 'Marion', 'Newport', 'Oakland', 'Plymouth', 'Portland', 'Richmond', 'Shelby', 'Troy', 'Union', 'Vernon', 'Warren', 'Albany', 'Boston', 'Chicago', 'Denver', 'Houston', 'Miami', 'Phoenix', 'Seattle', 'Austin', 'Atlanta', 'Baltimore', 'Charlotte', 'Detroit', 'El Paso', 'Fort Worth', 'Indianapolis', 'Jacksonville', 'Las Vegas', 'Los Angeles', 'Louisville', 'Memphis', 'Milwaukee', 'Nashville', 'New York', 'Oklahoma City', 'Philadelphia', 'Sacramento', 'San Antonio', 'San Diego', 'San Francisco', 'San Jose', 'Spokane', 'Sparks', 'Spartanburg', 'Tucson', 'Tulsa', 'Washington', 'Wichita', 'Naples', 'Rome', 'Milan', 'Turin', 'Florence', 'Venice', 'Bologna', 'Genoa', 'Palermo', 'Verona', 'Warsaw', 'Krakow', 'Gdansk', 'Wroclaw', 'Poznan', 'Berlin', 'Munich', 'Hamburg', 'Vienna', 'Prague', 'Paris', 'Lyon', 'Madrid', 'Barcelona', 'Lisbon', 'Amsterdam', 'Brussels', 'Copenhagen', 'Stockholm', 'Oslo', 'Helsinki', 'Dublin', 'London', 'Manchester-by-the-Sea', 'Llanfairpwllgwyngyll'];
const cities = cityNames.map((name, i) => ({ id: i + 1, name, postalCodePrefix: pad(int(10, 99)) }));

const sizes = [
  { id: 1, name: 'Small (25cm)', multiplier: 0.8 },
  { id: 2, name: 'Medium (30cm)', multiplier: 1 },
  { id: 3, name: 'Large (35cm)', multiplier: 1.3 },
  { id: 4, name: 'Family (45cm)', multiplier: 1.8 },
];
const crusts = [
  { id: 1, name: 'Classic', extra: 0 },
  { id: 2, name: 'Thin & crispy', extra: 0 },
  { id: 3, name: 'Thick pan', extra: 1 },
  { id: 4, name: 'Cheese-stuffed crust', extra: 2.5 },
  { id: 5, name: 'Gluten-free', extra: 3 },
  { id: 6, name: 'Whole wheat', extra: 1 },
];
const sauces = [
  { id: 1, name: 'Tomato (San Marzano)', extra: 0 },
  { id: 2, name: 'White garlic cream', extra: 0.5 },
  { id: 3, name: 'BBQ', extra: 0.5 },
  { id: 4, name: 'Basil pesto', extra: 1 },
  { id: 5, name: 'Spicy arrabbiata', extra: 0.5 },
  { id: 6, name: 'No sauce', extra: 0 },
];
const cheeses = [
  { id: 1, name: 'Mozzarella', extra: 0 },
  { id: 2, name: 'Extra mozzarella', extra: 1.5 },
  { id: 3, name: 'Buffalo mozzarella', extra: 2.5 },
  { id: 4, name: 'Vegan cheese', extra: 2 },
  { id: 5, name: 'No cheese', extra: 0 },
];
const toppings = [
  { id: 1, name: 'Mushrooms', price: 1.2, vegan: true },
  { id: 2, name: 'Black olives', price: 1, vegan: true },
  { id: 3, name: 'Red onions', price: 0.8, vegan: true },
  { id: 4, name: 'Bell peppers', price: 1, vegan: true },
  { id: 5, name: 'Pepperoni', price: 1.8, vegan: false },
  { id: 6, name: 'Ham', price: 1.8, vegan: false },
  { id: 7, name: 'Bacon', price: 2, vegan: false },
  { id: 8, name: 'Grilled chicken', price: 2.2, vegan: false },
  { id: 9, name: 'Anchovies', price: 1.5, vegan: false },
  { id: 10, name: 'Jalapeños', price: 1, vegan: true },
  { id: 11, name: 'Pineapple', price: 1.2, vegan: true },
  { id: 12, name: 'Rucola', price: 1, vegan: true },
  { id: 13, name: 'Sweet corn', price: 0.8, vegan: true },
  { id: 14, name: 'Sun-dried tomatoes', price: 1.5, vegan: true },
  { id: 15, name: 'Truffle oil', price: 3, vegan: true },
  { id: 16, name: 'Extra garlic', price: 0.5, vegan: true },
];
const drinks = [
  { id: 1, name: 'Cola 0.5L', price: 2.5 },
  { id: 2, name: 'Cola Zero 0.5L', price: 2.5 },
  { id: 3, name: 'Lemon soda 0.33L', price: 2.2 },
  { id: 4, name: 'Sparkling water 0.5L', price: 1.8 },
  { id: 5, name: 'Still water 0.5L', price: 1.8 },
  { id: 6, name: 'Fresh orange juice 0.3L', price: 3.9 },
  { id: 7, name: 'Craft beer IPA 0.5L', price: 5.5 },
  { id: 8, name: 'House red wine (glass)', price: 6 },
];

const LOREM_TAIL = ' Baked in our wood-fired oven at 450°C for exactly 90 seconds, finished with a drizzle of extra virgin olive oil and fresh basil leaves picked every morning.';
const pizzas = [
  ['Margherita', 'The queen of pizzas: San Marzano tomato sauce, fior di latte mozzarella and fresh basil.', 9.5, 'classic', ['gluten', 'milk'], 820, 0],
  ['Marinara', 'Tomato sauce, garlic, oregano and extra virgin olive oil. No cheese, all flavour.', 8.9, 'vegan', ['gluten'], 640, 0],
  ['Pepperoni', 'Tomato sauce, mozzarella and a generous layer of spicy pepperoni slices.', 12.99, 'Classic', ['gluten', 'milk'], 1040, 1],
  ['Quattro Formaggi', 'Mozzarella, gorgonzola, parmigiano reggiano and fontina on a white base.', 14.5, 'vegetarian', ['gluten', 'milk'], 1150, 0],
  ['Capricciosa', 'Tomato, mozzarella, cooked ham, mushrooms, artichokes and black olives.', 13.49, 'classic', ['gluten', 'milk'], 980, 0],
  ['Diavola', 'Tomato, mozzarella, spicy salami, chili flakes and a touch of honey.', 12.5, 'spicy', ['gluten', 'milk'], 1010, 3],
  ['Hawaiian', 'Tomato, mozzarella, ham and pineapple. Yes, we know. People keep ordering it.', 11.99, 'classic', ['gluten', 'milk'], 950, 0],
  ['Prosciutto e Funghi', 'Tomato, mozzarella, prosciutto cotto and champignon mushrooms.', 12.9, 'Classic', ['gluten', 'milk'], 960, 0],
  ['Vegetariana', 'Tomato, mozzarella, grilled zucchini, eggplant, bell peppers and red onion.', 12.49, 'Vegetarian', ['gluten', 'milk'], 870, 0],
  ['BBQ Chicken', 'BBQ sauce, mozzarella, grilled chicken, red onion, sweet corn and fresh coriander.', 14.99, 'meat', ['gluten', 'milk', 'mustard', 'celery'], 1120, 1],
  ['Calzone', 'Folded pizza filled with ricotta, mozzarella, ham and salami, topped with tomato sauce.', 13.9, 'classic', ['gluten', 'milk', 'eggs'], 1250, 0],
  ['Napoletana', 'Tomato, mozzarella, anchovies, capers and oregano. A true southern classic.', 12.2, 'classic', ['gluten', 'milk', 'fish'], 900, 0],
  ['Siciliana', 'Tomato, mozzarella, anchovies, olives, capers, cherry tomatoes and pecorino.', 13.3, 'classic', ['gluten', 'milk', 'fish'], 930, 1],
  ['Frutti di Mare', 'Tomato, garlic, mussels, clams, prawns, calamari and parsley. No cheese.', 18.9, 'premium', ['gluten', 'shellfish', 'fish', 'sulphites'], 890, 0],
  ['Tonno e Cipolla', 'Tomato, mozzarella, tuna and thinly sliced red onion from Tropea.', 12.7, 'classic', ['gluten', 'milk', 'fish'], 940, 0],
  ['Bufalina', 'Tomato, buffalo mozzarella DOP added after baking, cherry tomatoes and basil.', 15.5, 'premium', ['gluten', 'milk'], 880, 0],
  ['Ortolana Vegana', 'Tomato, vegan cheese, grilled vegetables, rucola and toasted pine nuts.', 13.99, 'Vegan', ['gluten', 'nuts', 'soy'], 760, 0],
  ['Carbonara', 'White base, guanciale, egg yolk cream, pecorino romano and black pepper.', 15.9, 'premium', ['gluten', 'milk', 'eggs'], 1290, 0],
  ['Tartufo Nero', 'White base, mozzarella, porcini mushrooms, black truffle carpaccio and parmigiano.', 21.5, 'premium', ['gluten', 'milk'], 990, 0],
  ['Spinach & Ricotta', 'White base, spinach, ricotta, garlic, mozzarella and a hint of nutmeg.', 12.8, 'vegetarian', ['gluten', 'milk'], 860, 0],
  ['Meat Lovers Supreme Deluxe Extra Large Edition', 'Tomato, mozzarella, pepperoni, ham, bacon, Italian sausage and minced beef.', 17.49, 'meat', ['gluten', 'milk', 'mustard'], 1480, 1],
  ['Buffalo Chicken Ranch', 'Buffalo hot sauce, mozzarella, chicken, celery, blue cheese ranch drizzle.', 15.2, 'spicy', ['gluten', 'milk', 'eggs', 'celery'], 1160, 2],
  ['Pesto Genovese', 'Basil pesto base, mozzarella, cherry tomatoes, potatoes and green beans.', 13.6, 'vegetarian', ['gluten', 'milk', 'nuts'], 980, 0],
  ["'Nduja Inferno", "Tomato, mozzarella, spicy Calabrian 'nduja, red onions and fresh chili.", 14.4, 'Spicy', ['gluten', 'milk'], 1070, 3],
  ['Gorgonzola & Pear', 'White base, gorgonzola, caramelised pear, walnuts and a drizzle of honey.', 14.9, 'premium', ['gluten', 'milk', 'nuts'], 1030, 0],
  ['Salsiccia e Friarielli', 'Smoked provola, Italian sausage and friarielli (Neapolitan broccoli rabe).', 14.2, 'meat', ['gluten', 'milk'], 1090, 1],
  ['Vegan Garden', 'Tomato, vegan cheese, mushrooms, bell peppers, olives, sweet corn and rucola.', 13.2, 'vegan', ['gluten', 'soy'], 720, 0],
  ['Breakfast Pizza', 'White base, mozzarella, crispy bacon, two fried eggs and chives. Served until 1pm.', 13.8, 'meat', ['gluten', 'milk', 'eggs'], 1210, 0],
].map(([name, description, price, category, allergens, calories, spicyLevel], i) => ({
  id: i + 1,
  name,
  description: description + LOREM_TAIL,
  price,
  category,
  allergens,
  calories,
  spicyLevel,
  isVegan: String(category).toLowerCase() === 'vegan',
  available: ![14, 19, 28].includes(i + 1),
  popularity: int(10, 100),
  defaultSauceId: name.includes('BBQ') ? 3 : name.includes('Pesto') ? 4 : 1,
  emoji: '🍕',
  createdAt: daysAgo(int(200, 900)),
}));

// ---------------------------------------------------------------- users
const users = [
  {
    id: 1, email: 'boss@pizzadash.local', password: 'admin', role: 'superadmin',
    firstName: 'Giuseppe', lastName: 'Rossi', phoneNumber: '+1 555-0100',
    address: { street: 'Via Roma', houseNumber: '1', city: 'Naples', postalCode: '80100' },
    loyaltyPoints: 0, totalOrders: 0, createdAt: daysAgo(1200), lastLoginAt: daysAgo(0),
  },
  {
    id: 2, email: 'dev@pizzadash.local', password: 'dev123', role: 'developer',
    firstName: 'Mark', lastName: 'Developer', phoneNumber: '+1 555-0101',
    address: { street: 'Main Street', houseNumber: '42', city: 'Springfield', postalCode: '62701' },
    loyaltyPoints: 0, totalOrders: 0, createdAt: daysAgo(800), lastLoginAt: daysAgo(1),
  },
  {
    id: 3, email: 'anna@example.com', password: 'pizza123', role: 'client',
    firstName: 'Anna', lastName: 'Smith', phoneNumber: '+1 555-0142',
    address: { street: 'Maple Street', houseNumber: '17B', city: 'Springfield', postalCode: '62704' },
    loyaltyPoints: 340, totalOrders: 0, createdAt: daysAgo(400), lastLoginAt: daysAgo(2),
    marketingConsent: true,
  },
];
for (let id = 4; id <= 124; id++) {
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const city = pick(cities);
  const noAddress = [17, 38, 51, 77, 96, 110].includes(id);
  users.push({
    id,
    email: `${firstName}.${lastName}`.toLowerCase().replace(/[^a-z.]/g, '') + id + '@example.com',
    password: pick(['qwerty', '123456', 'password', 'pizza', 'letmein', 'iloveyou', 'margherita1']),
    role: 'client',
    firstName,
    lastName,
    phoneNumber: `+1 555-${pad(int(0, 999), 3)}-${pad(int(0, 9999), 4)}`,
    address: noAddress ? null : { street: pick(streets), houseNumber: String(int(1, 250)) + (chance(0.15) ? pick(['A', 'B', 'C']) : ''), city: city.name, postalCode: city.postalCodePrefix + pad(int(0, 999), 3) },
    loyaltyPoints: int(0, 2500),
    totalOrders: 0,
    createdAt: daysAgo(int(5, 900)),
    lastLoginAt: daysAgo(int(0, 60)),
    marketingConsent: chance(0.5),
    notes: chance(0.1) ? pick(['VIP - always add free tiramisu', 'Complained about cold pizza twice', 'Tips well', 'Do not deliver after 10pm']) : '',
  });
}
const clients = users.filter((u) => u.id >= 3);

// ---------------------------------------------------------------- staff
const positions = ['General Manager', 'Pizzaiolo', 'Pizzaiolo', 'Kitchen helper', 'Cashier', 'Courier', 'Courier', 'Courier', 'Dishwasher', 'Waiter'];
const staff = [];
for (let id = 1; id <= 10; id++) {
  const position = positions[id - 1];
  const base = { 'General Manager': 3400, Manager: 2600, Pizzaiolo: 2000, 'Kitchen helper': 1000, Cashier: 950, Courier: 850, Dishwasher: 800, Waiter: 900 }[position];
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  staff.push({
    id,
    firstName,
    lastName,
    position,
    email: `${firstName}.${lastName}`.toLowerCase().replace(/[^a-z.]/g, '') + '@pizzadash.local',
    phoneNumber: `+1 555-${pad(int(0, 999), 3)}-${pad(int(0, 9999), 4)}`,
    salary: base + int(-3, 8) * 50,
    contractType: pick(['full-time', 'full-time', 'part-time', 'B2B', 'student']),
    hiredAt: daysAgo(int(30, 2500)),
    active: chance(0.9),
  });
}
const couriers = staff.filter((s) => s.position === 'Courier');

// ---------------------------------------------------------------- orders
const notesPool = ['Ring twice please', 'No onions!!', 'Leave at the door', 'Call when you arrive', 'Gate code 1234', 'Cut into 12 slices', 'Allergic to nuts - please be careful', 'Extra crispy please', 'Please bring change for 50', '<b>Extra napkins please</b>', '<i>Birthday party</i> - can you write HAPPY BIRTHDAY on the box?'];
function buildItem() {
  const pizza = pick(pizzas);
  const size = pick([sizes[0], sizes[1], sizes[1], sizes[2], sizes[2], sizes[3]]);
  const crust = pick([crusts[0], crusts[0], crusts[0], crusts[1], crusts[1], crusts[2], crusts[3], crusts[4], crusts[5]]);
  const cheese = pick([cheeses[0], cheeses[0], cheeses[0], cheeses[1], cheeses[2], cheeses[3]]);
  const tops = [];
  const n = pick([0, 0, 0, 1, 1, 2, 3]);
  for (let i = 0; i < n; i++) tops.push(pick(toppings));
  const quantity = pick([1, 1, 1, 1, 2, 2, 3]);
  const unitPrice = round2(pizza.price * size.multiplier + crust.extra + cheese.extra + tops.reduce((s, t) => s + t.price, 0));
  return {
    pizzaId: pizza.id,
    pizzaName: pizza.name,
    sizeId: size.id,
    size: size.name,
    crustId: crust.id,
    sauceId: pizza.defaultSauceId,
    cheeseId: cheese.id,
    toppingIds: tops.map((t) => t.id),
    quantity,
    unitPrice,
    lineTotal: round2(unitPrice * quantity),
  };
}

const orders = [];
let orderId = 1000;
// older orders first (ascending ids = ascending dates)
for (let d = DAYS_OF_DATA; d >= 0; d--) {
  const date = new Date(NOW);
  date.setDate(date.getDate() - d);
  const weekend = [0, 5, 6].includes(date.getDay());
  const count = d === 0 ? 18 : int(weekend ? 18 : 11, weekend ? 26 : 17);
  for (let k = 0; k < count; k++) {
    const user = chance(0.02) ? clients[0] : pick(clients);
    const items = [];
    const itemCount = pick([1, 1, 1, 2, 2, 3]);
    for (let i = 0; i < itemCount; i++) items.push(buildItem());
    const orderDrinks = [];
    if (chance(0.45)) {
      const dr = pick(drinks);
      orderDrinks.push({ drinkId: dr.id, name: dr.name, price: dr.price, quantity: int(1, 3) });
    }
    const deliveryType = chance(0.7) ? 'delivery' : 'pickup';
    const deliveryFee = deliveryType === 'delivery' ? 3.5 : 0;
    const subtotal = items.reduce((s, i) => s + i.lineTotal, 0) + orderDrinks.reduce((s, x) => s + x.price * x.quantity, 0);
    let status;
    if (d === 0) status = k < 5 ? 0 : k < 9 ? 1 : k < 12 ? 2 : k < 15 ? 3 : 4;
    else status = chance(0.08) ? 5 : 4;
    const legacy = d > 60 && chance(0.06);
    const createdAt = daysAgo(d);
    const address = deliveryType === 'delivery'
      ? user.address || { street: pick(streets), houseNumber: String(int(1, 99)), city: pick(cities).name, postalCode: pad(int(10000, 99999), 5) }
      : null;
    orders.push({
      id: orderId++,
      userId: user.id,
      customerName: `${user.firstName} ${user.lastName}`,
      contactPhone: user.phoneNumber,
      items,
      drinks: orderDrinks,
      deliveryType,
      address,
      deliveryFee,
      total: round2(subtotal + deliveryFee),
      status: legacy ? 'DELIVERED' : status, // orders imported from the old system have string statuses
      paymentMethod: pick(['cash', 'card', 'card', 'online']),
      notes: chance(0.25) ? pick(notesPool) : '',
      source: pick(['web', 'web', 'phone', 'app']),
      courierId: deliveryType === 'delivery' && status >= 3 ? pick(couriers).id : null,
      createdAt,
      updatedAt: createdAt,
    });
  }
}
// a few "special" active orders for the kitchen view
const todays = orders.filter((o) => o.status === 0 || o.status === 1);
todays[0].notes = '<marquee>PLEASE HURRY, WE ARE STARVING</marquee>';
todays[2].notes = '<b>Extra napkins please</b> and <u>no</u> plastic cutlery';
todays[4].notes = '<h1>BIG ORDER FOR THE OFFICE</h1>';

for (const u of users) u.totalOrders = orders.filter((o) => o.userId === u.id).length;

// ---------------------------------------------------------------- inventory
const ingredients = [
  ['Tipo 00 flour', 'kg', 180, 50, 'Molino Caputo Distribuzione Italia S.r.l.', 1.4],
  ['San Marzano tomatoes', 'kg', 64, 40, 'Fratelli Rossi Importazioni Alimentari S.r.l.', 3.2],
  ['Fior di latte mozzarella', 'kg', 22, 30, 'Caseificio Il Casolare di Campania', 9.8],
  ['Buffalo mozzarella DOP', 'kg', 6, 8, 'Caseificio Il Casolare di Campania', 16.5],
  ['Vegan cheese', 'kg', 4, 3, 'GreenSpread Plant Foods Inc.', 14],
  ['Gorgonzola', 'g', 2800, 2000, 'Fratelli Rossi Importazioni Alimentari S.r.l.', 0.018],
  ['Parmigiano Reggiano', 'g', 900, 1500, 'Consorzio Parmigiano Reggiano', 0.024],
  ['Pepperoni', 'kg', 9, 6, 'Smokehouse Meats & Deli Wholesale', 12.4],
  ['Prosciutto cotto', 'kg', 7, 5, 'Smokehouse Meats & Deli Wholesale', 13.9],
  ['Bacon', 'kg', 3, 4, 'Smokehouse Meats & Deli Wholesale', 11.2],
  ['Italian sausage', 'kg', 5, 4, 'Smokehouse Meats & Deli Wholesale', 10.5],
  ['Guanciale', 'g', 1500, 1000, 'Fratelli Rossi Importazioni Alimentari S.r.l.', 0.032],
  ["'Nduja", 'g', 600, 800, 'Calabria Spicy Foods', 0.04],
  ['Chicken breast', 'kg', 8, 6, 'Smokehouse Meats & Deli Wholesale', 8.9],
  ['Tuna (canned)', 'pcs', 48, 24, 'Mare Nostrum Seafood', 2.1],
  ['Anchovies', 'pcs', 12, 20, 'Mare Nostrum Seafood', 3.4],
  ['Mussels', 'kg', 2, 3, 'Mare Nostrum Seafood', 7.5],
  ['Prawns', 'kg', 3, 3, 'Mare Nostrum Seafood', 18],
  ['Mushrooms', 'kg', 11, 8, 'Local Farm Co-op', 4.2],
  ['Porcini mushrooms (dried)', 'g', 400, 300, 'Fratelli Rossi Importazioni Alimentari S.r.l.', 0.09],
  ['Black truffle', 'g', 45, 100, 'Tartufi di Norcia', 2.6],
  ['Black olives', 'kg', 6, 4, 'Fratelli Rossi Importazioni Alimentari S.r.l.', 6.3],
  ['Red onions', 'kg', 14, 6, 'Local Farm Co-op', 1.6],
  ['Bell peppers', 'kg', 9, 6, 'Local Farm Co-op', 3.1],
  ['Jalapeños', 'kg', 2, 2, 'Local Farm Co-op', 5.2],
  ['Pineapple', 'pcs', 6, 4, 'Tropical Imports Ltd.', 2.9],
  ['Rucola', 'kg', 1, 2, 'Local Farm Co-op', 9],
  ['Sweet corn', 'pcs', 30, 12, 'Local Farm Co-op', 1.1],
  ['Basil', 'g', 300, 500, 'Local Farm Co-op', 0.03],
  ['Extra virgin olive oil', 'l', 26, 10, 'Frantoio Oleario Pugliese', 9.4],
  ['Truffle oil', 'l', 0.4, 1, 'Tartufi di Norcia', 42],
  ['Garlic', 'kg', 3, 1, 'Local Farm Co-op', 4.8],
  ['Pizza boxes 30cm', 'pcs', 340, 200, 'BoxIt Packaging Solutions International', 0.32],
  ['Pizza boxes 45cm', 'pcs', 40, 60, 'BoxIt Packaging Solutions International', 0.55],
].map(([name, unit, stock, minStock, supplier, costPerUnit], i) => ({
  id: i + 1, name, unit, stock, minStock, supplier, costPerUnit, lastRestockedAt: daysAgo(int(1, 30)),
}));

// ---------------------------------------------------------------- expenses (finance)
const expenses = [];
let expId = 1;
for (let m = 2; m >= 0; m--) {
  const dt = new Date(NOW.getFullYear(), NOW.getMonth() - m, 1);
  const month = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}`;
  for (const [category, min, max] of [['Ingredients', 6000, 7500], ['Rent', 2200, 2200], ['Utilities', 600, 900], ['Marketing', 200, 800], ['Equipment', 0, 600], ['Packaging', 400, 600]]) {
    const share = m === 0 ? NOW.getDate() / new Date(NOW.getFullYear(), NOW.getMonth() + 1, 0).getDate() : 1;
    expenses.push({ id: expId++, month, category, amount: round2((min + rand() * (max - min)) * share) });
  }
}

// ---------------------------------------------------------------- audit log
const actions = ['LOGIN', 'LOGIN', 'LOGOUT', 'ORDER_CREATED', 'ORDER_CREATED', 'ORDER_STATUS_CHANGED', 'ORDER_STATUS_CHANGED', 'ORDER_CANCELLED', 'MENU_ITEM_UPDATED', 'PRICE_CHANGED', 'USER_ROLE_CHANGED', 'SETTINGS_UPDATED', 'INVENTORY_RESTOCKED', 'EXPORT_REQUESTED', 'PASSWORD_RESET'];
const auditLogs = [];
for (let id = 1; id <= 1500; id++) {
  const u = chance(0.3) ? users[int(0, 2)] : pick(users);
  const action = pick(actions);
  auditLogs.push({
    id,
    timestamp: daysAgo(int(0, DAYS_OF_DATA)),
    userId: u.id,
    userEmail: u.email,
    action,
    entity: action.startsWith('ORDER') ? 'order' : action.startsWith('MENU') || action === 'PRICE_CHANGED' ? 'pizza' : action.startsWith('INVENTORY') ? 'ingredient' : 'user',
    entityId: int(1, 500),
    details: { userAgent: pick(['Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4) Safari/605.1.15', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4) Mobile/15E148', 'PostmanRuntime/7.37.3']), success: chance(0.95), durationMs: int(20, 4000) },
    ip: `10.0.${int(0, 255)}.${int(1, 254)}`,
  });
}
auditLogs.sort((a, b) => a.timestamp.localeCompare(b.timestamp));

// ---------------------------------------------------------------- settings
const settings = {
  pizzeriaName: 'PizzaDash Trattoria',
  phone: '+1 555-0199',
  email: 'hello@pizzadash.local',
  address: '1 Via Roma, Naples',
  currency: 'USD',
  deliveryFee: 3.5,
  minOrderValue: 15,
  taxRate: 0.08,
  maxDeliveryDistanceKm: 7,
  openingHours: {
    monday: { open: '11:00', close: '22:00' },
    tuesday: { open: '11:00', close: '22:00' },
    wednesday: { open: '11:00', close: '22:00' },
    thursday: { open: '11:00', close: '22:00' },
    friday: { open: '11:00', close: '23:30' },
    saturday: { open: '12:00', close: '23:30' },
    sunday: { open: '12:00', close: '21:00' },
  },
  maintenanceMode: false,
};

const statuses = [
  { id: 0, label: 'New', color: '#1976d2' },
  { id: 1, label: 'Preparing', color: '#ed6c02' },
  { id: 2, label: 'Baking', color: '#d32f2f' },
  { id: 3, label: 'Ready', color: '#2e7d32' },
  { id: 4, label: 'Delivered', color: '#757575' },
  { id: 5, label: 'Cancelled', color: '#000000' },
];

const db = { users, pizzas, sizes, crusts, sauces, cheeses, toppings, drinks, cities, orders, statuses, ingredients, staff, expenses, auditLogs, settings };
const out = path.join(__dirname, '..', 'db.json');
fs.writeFileSync(out, JSON.stringify(db, null, 2));
console.log(`db.json generated: ${users.length} users, ${pizzas.length} pizzas, ${orders.length} orders, ${auditLogs.length} audit logs, ${ingredients.length} ingredients, ${staff.length} staff`);
