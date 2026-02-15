const jwt = require('jsonwebtoken');
const CONTRA = "contra123";

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).json({message:"Usuario sin token"});
    try {
        const decoded = jwt.verify(token.split(" ")[1], CONTRA);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message:"Token inválido"});
    }
};

const checkRol = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Acceso denegado" });
        }
        next();
    };
};

module.exports = { verifyToken, checkRol, CONTRA };