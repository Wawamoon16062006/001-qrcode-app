const accessControl = (req, res, next) => {
    const { nom, prix, stock } = req.body;

    if (!nom || typeof nom !== 'string') {
        return res.status(400).json({ message: "Le champ 'nom' est requis et doit être une chaîne de caractères." });
    }
    if (typeof prix !== 'number' || prix <= 0) {
        return res.status(400).json({ message: "Le champ 'prix' est requis et doit être un nombre positif." });
    }
    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({ message: "Le champ 'stock' est requis et doit être un nombre entier non négatif." });
    }

    next();
};

const verifierId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Id invalide" });
    }

    next();
};

module.exports = { accessControl, verifierId };