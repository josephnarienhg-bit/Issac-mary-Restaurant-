const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbFile = path.resolve(__dirname, 'restaurant.db');
const db = new sqlite3.Database(dbFile);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    items TEXT NOT NULL,
    total REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Only 4 menu items: Chicken Fry, Pizza, Pasta, and Tea
  // Using reliable food image URLs that work
  const imagesByName = {
    'Chicken Fry': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop&q=80', // Chicken Fry
    'Pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&q=80', // Pizza
    'Pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop&q=80', // Pasta
    'Tea': 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&q=80' // Tea
  };

  db.get('SELECT COUNT(*) as cnt FROM menu', (err, row) => {
    if (err) return console.error(err);
    
    // Delete all existing items first
    db.run('DELETE FROM menu', (err) => {
      if (err) return console.error('Error deleting menu items:', err.message);
      
      // Insert only the 4 items
      const items = [
        ['Chicken Fry', 80, imagesByName['Chicken Fry']],
        ['Pizza', 150, imagesByName['Pizza']],
        ['Pasta', 130, imagesByName['Pasta']],
        ['Tea', 10, imagesByName['Tea']]
      ];
      
      const stmt = db.prepare('INSERT INTO menu (name, price, image) VALUES (?, ?, ?)');
      items.forEach(i => stmt.run(i[0], i[1], i[2]));
      stmt.finalize();
      console.log('Seeded 4 menu items: Chicken Fry, Pizza, Pasta, Tea');
    });
  });
});

module.exports = db;
