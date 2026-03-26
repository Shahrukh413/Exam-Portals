const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ===== MIDDLEWARE =====
app.use(express.json());
app.use(cors());

// ===== ROUTES =====
app.use('/api/questions', require('./routes/questions'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/exam', require('./routes/exam'));
app.use('/api/result', require('./routes/result'));

// ===== TEST ROUTE =====
app.get('/', (req, res) => {
  res.send('API Running 🚀');
});

// ===== DB CONNECT + SERVER START =====
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('✅ MongoDB Connected');
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch(err => console.log('❌ DB Error:', err));