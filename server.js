require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(express.json());

// Connexion DB
connectDB();

// Routes
app.use('/api/persons', require('./routes/personRoutes'));

// Serveur
app.listen(3000, () => {
  console.log("Serveur lancé sur le port 3000");
});