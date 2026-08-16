const jwt = require('jsonwebtoken');

// Verifies the Bearer token on incoming requests
const authenticateJWT = function(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization header missing' });
    }

    // Header format is "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Token not found in header' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
        if (err) {
            return res.status(401).json({ message: 'Token is not valid' });
        }
        req.auth = payload;
        next();
    });
};

module.exports = authenticateJWT;