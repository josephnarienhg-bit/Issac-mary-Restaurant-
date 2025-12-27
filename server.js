const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Menu endpoints
app.get('/api/menu', (req, res) => {
  db.all('SELECT * FROM menu ORDER BY id', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/menu/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM menu WHERE id = ?', id, (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
});

app.post('/api/menu', (req, res) => {
  const { name, price, image } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'Missing name or price' });
  db.run('INSERT INTO menu (name, price, image) VALUES (?, ?, ?)', [name, price, image || null], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

app.put('/api/menu/:id', (req, res) => {
  const id = req.params.id;
  const { name, price, image } = req.body;
  db.run('UPDATE menu SET name = ?, price = ?, image = ? WHERE id = ?', [name, price, image, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ updated: this.changes });
  });
});

app.delete('/api/menu/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM menu WHERE id = ?', id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ deleted: this.changes });
  });
});

// Orders
app.post('/api/orders', (req, res) => {
  const { items, total } = req.body; // items should be array
  if (!items || total == null) return res.status(400).json({ error: 'Missing items or total' });
  const itemsStr = JSON.stringify(items);
  db.run('INSERT INTO orders (items, total) VALUES (?, ?)', [itemsStr, total], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// Monthly sales report
app.get('/api/reports/monthly', (req, res) => {
  const sql = `SELECT strftime('%Y-%m', created_at) as month, SUM(total) as total, COUNT(*) as orders
               FROM orders GROUP BY month ORDER BY month DESC`;
  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
