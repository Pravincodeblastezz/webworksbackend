const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbFile = path.join(__dirname, 'db.json');
const adapter = new JSONFile(dbFile);
const defaultData = { creators: [] };
const db = new Low(adapter, defaultData);

async function initDB() {
  await db.read();
  if (!db.data) {
    db.data = defaultData;
    await db.write();
  }
}
initDB();

const ADMIN = {
  email: 'admin@creator.com',
  password: 'admin123',
};

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN.email && password === ADMIN.password) {
    res.json({ success: true, token: 'admin-token-123' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});


app.get('/creators', async (req, res) => {
  await db.read();
  res.json(db.data.creators);
});

app.get('/creators/:id', async (req, res) => {
  await db.read();
  const creator = db.data.creators.find(c => c.id === req.params.id);
  if (!creator) return res.status(404).json({ error: 'Creator not found' });
  res.json(creator);
});

app.post('/creators', async (req, res) => {
  await db.read();
  const { name, designation, about, price, media } = req.body;
  const newCreator = {
    id: nanoid(),
    name,
    designation,
    about,
    price,
    media,
  };
  db.data.creators.push(newCreator);
  await db.write();
  res.status(201).json(newCreator);
});

app.put('/creators/:id', async (req, res) => {
  await db.read();
  const idx = db.data.creators.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.data.creators[idx] = { ...db.data.creators[idx], ...req.body };
  await db.write();
  res.json(db.data.creators[idx]);
});

app.delete('/creators/:id', async (req, res) => {
  await db.read();
  db.data.creators = db.data.creators.filter(c => c.id !== req.params.id);
  await db.write();
  res.json({ success: true });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
