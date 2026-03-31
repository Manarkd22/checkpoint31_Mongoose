const mongoose = require('mongoose');

//schéma Person
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// modèle Person
const Person = mongoose.model('Person', personSchema);

module.exports = Person;
