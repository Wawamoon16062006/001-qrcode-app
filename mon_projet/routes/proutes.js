const express = require('express');
const router = express.Router();
const pool = require('../config/Db');
const { accessControl, verifierId } = require('../middleware/pmiddleware');

router.get('/', async (req, res) => {
    try {
        const [list] = await pool.execute('SELECT * FROM produit');
        res.json(list);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des produits' });
    }
});

router.get('/:id', verifierId, async (req, res) => {
    const id = req.params.id;
    try {
        const [lignes] = await pool.execute('SELECT * FROM produit WHERE id = ?', [id]);

        if (lignes.length === 0) {
            return res.status(404).json({ message: 'Produit non trouvé' });
        }

        res.json(lignes[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération du produit' });
    }
});
router.post('/', accessControl, async (req, res) => {
    const { nom, prix, stock, categorie } = req.body;
    try {
        const [resultat] = await pool.execute(
            'INSERT INTO produit (nom, prix, stock, categorie) VALUES (?, ?, ?, ?)',
            [nom, prix, stock, categorie || null]
        );
        res.status(201).json({
            message: 'Produit ajouté avec succès',
            id: resultat.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de l'ajout du produit" });
    }
});
module.exports = router;