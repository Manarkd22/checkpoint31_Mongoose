const Person = require('../models/Person');

async function runCRUDOperations() {
  try {
    //Créer et sauvegarder un enregistrement d'un modèle
    const person = new Person({
      name: "Alice",
      age: 25,
      favoriteFoods: ["Pizza", "Sushi"]
    });

    await person.save();
    console.log("Personne sauvegardée :", person);

    //Créer de nombreux enregistrements avec model.create()
    const arrayOfPeople = [
      { name: "John", age: 30, favoriteFoods: ["Burrito", "Burger"] },
      { name: "Mary", age: 22, favoriteFoods: ["Salad"] },
      { name: "Peter", age: 35, favoriteFoods: ["Steak", "Burrito"] }
    ];

    const createdPeople = await Person.create(arrayOfPeople);
    console.log("Personnes créées :", createdPeople);

    // Utiliser model.find() pour rechercher dans la base de données
    const maryPeople = await Person.find({ name: "Mary" });
    console.log("Personnes nommées Mary :", maryPeople);

    //Utilisez model.findOne() pour renvoyer un seul document
    const burritoPerson = await Person.findOne({ favoriteFoods: "Burrito" });
    console.log("Personne qui aime Burrito :", burritoPerson);

    //Utilisez model.findById() pour rechercher par _id
    if (burritoPerson) {
      const foundPerson = await Person.findById(burritoPerson._id);
      console.log("Personne trouvée par ID :", foundPerson);

      //Exécuter des mises à jour classiques : Find, Edit, puis Save
      foundPerson.favoriteFoods.push("hamburger"); // Ajouter "hamburger"
      const updatedPerson = await foundPerson.save();
      console.log("Personne mise à jour :", updatedPerson);
    }

    // Exécuter de nouvelles mises à jour avec model.findOneAndUpdate()
    const johnUpdated = await Person.findOneAndUpdate(
      { name: "John" },
      { age: 20 },
      { new: true }
    );
    console.log("Personne mise à jour via findOneAndUpdate :", johnUpdated);

    //Supprimer un document avec model.findByIdAndDelete()
    if (burritoPerson && burritoPerson._id !== johnUpdated._id) {
      const removedPerson = await Person.findByIdAndDelete(burritoPerson._id);
      console.log("Personne supprimée :", removedPerson);
    }

    //Supprimer de nombreux documents avec model.deleteMany()
    const deleteResult = await Person.deleteMany({ name: "Mary" });
    console.log("Résultat de la suppression :", deleteResult);

    //Chain Search Query Helpers
    const results = await Person.find({ favoriteFoods: "Burrito" })
      .sort({ name: 1 })
      .limit(2)
      .select({ age: 0 });
    console.log("Résultats avec chainage :", results);

  } catch (err) {
    console.error("Erreur :", err);
  }
}

// Exécuter les opérations
runCRUDOperations();
