const express = require('express');
const mysql2 = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static('public'));

// MySQL connection
const db = mysql2.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Sathvika123', // change to your password if needed
  database: 'reviews_db'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

// POST route to submit rating
app.post('/submit', (req, res) => {
  const { username, rating, comment } = req.body;
  const query = 'INSERT INTO reviews (username, rating, comment) VALUES (?, ?, ?)';
  db.query(query, [username, rating, comment], (err, result) => {
    if (err) return res.status(500).send('Database insert error');
    res.send('Review submitted successfully');
  });
});

// GET route to fetch reviews
app.get('/reviews', (req, res) => {
  db.query('SELECT * FROM reviews ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).send('Database read error');
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log(`Server running on port 5000`);
});
