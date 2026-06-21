const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {

    if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer ')) {
        return res.status(401).json({ message: "no existe un token actual" });

    } else {

        const token = req.headers.authorization.split(' ')[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET); //desencrypta
            req.user = decoded;
            next();
        }
        catch {
            return res.status(401).json({ message: "EL token de la peticion no coincide" })
        }
    }
}

module.exports = authMiddleware;