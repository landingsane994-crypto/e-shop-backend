const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// ✅ MIDDLEWARE (OBLIGATOIRE)
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ✅ ROUTE RACINE (TEST 1️⃣)
app.get('/', (req, res) => {
  res.json({ message: '🚀 E-SHOP API OK !' });
});

// ✅ ROUTES API
app.get('/api/products', (req, res) => {
  res.json([]);
});

// ✅ 404 FINAL
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// ✅ MONGOOSE (EN DERNIER)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connecté'))
  .catch(err => console.error('❌ MongoDB erreur:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {  // ← '0.0.0.0' IMPORTANT !
  console.log(`🚀 Serveur http://localhost:${PORT}`);
});
