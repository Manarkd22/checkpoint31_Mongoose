const mongoose = require('mongoose');
require('dotenv').config();

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('MongoDB connecté !');
  // Charger le contrôleur après la connexion réussie
  require('./controller/personController');
})
.catch(err => console.error('Erreur MongoDB :', err));

// Fermer proprement la connexion à l'arrêt de l'application
process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log("Mongoose déconnecté au arrêt de l'application");
    process.exit(0);
  });
});