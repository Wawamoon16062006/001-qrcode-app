require('dotenv').config();
const express = require('express');
const app = express();
const proutes = require('./routes/proutes');
const pmiddleware = require('./middleware/pmiddleware');


app.use(express.json());
app.use('/produit', proutes);

// app.use('/',  (req, res) => {
//     res.json({ message: 'Bienvenue sur le serveur !' });
// });

app.listen(process.env.DB_PORT, () => {
    console.log(`Serveur démarré sur le port ${process.env.DB_PORT}`);
});