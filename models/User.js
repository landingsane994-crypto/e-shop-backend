const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Ne PAS compiler le modèle ici - utiliser une fonction
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

// Hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Fonction pour obtenir/ créer le modèle
const getUserModel = () => {
  try {
    return mongoose.model('User');
  } catch (e) {
    return mongoose.model('User', userSchema);
  }
};

module.exports = getUserModel();
