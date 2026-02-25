const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Connexion MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Atlas connecté !'))
  .catch(err => console.error('❌ MongoDB Atlas erreur:', err));

// Test API
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend e-shop OK ! 🚀', date: new Date() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré: http://localhost:${PORT}`);
});
