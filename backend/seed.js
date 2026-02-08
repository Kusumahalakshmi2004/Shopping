require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('./models/Item');

const items = [
  { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 29.99 },
  { name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 89.99 },
  { name: 'USB-C Hub', description: '7-in-1 USB-C hub', price: 49.99 },
  { name: 'Monitor Stand', description: 'Adjustable monitor stand', price: 39.99 },
  { name: 'Webcam HD', description: '1080p webcam with mic', price: 59.99 },
  { name: 'Laptop Sleeve', description: 'Protective laptop sleeve', price: 24.99 },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-cart');
  await Item.deleteMany({});
  await Item.insertMany(items);
  console.log('Seeded', items.length, 'items');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
