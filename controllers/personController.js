const Person = require('../models/Person');

// CREATE
exports.createPerson = async (req, res) => {
  try {
    const person = await Person.create(req.body);
    res.status(201).json(person);
  } catch (err) {
    res.status(400).json(err);
  }
};

// READ ALL
exports.getAllPersons = async (req, res) => {
  const persons = await Person.find();
  res.json(persons);
};

// READ ONE
exports.getPersonById = async (req, res) => {
  const person = await Person.findById(req.params.id);
  res.json(person);
};

// UPDATE
exports.updatePerson = async (req, res) => {
  const person = await Person.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(person);
};

// DELETE
exports.deletePerson = async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: "Supprimé" });
};