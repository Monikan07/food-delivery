const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function (req, res, next) {
    // 1. Get token from the standard 'Authorization: Bearer <token>' header
    const authHeader = req.header('Authorization');

    // Check if the header exists and starts with 'Bearer '
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'No token found or token format is invalid (Expected: Bearer <token>)' });
    }

    // Extract the token (everything after 'Bearer ')
    const token = authHeader.split(' ')[1];

    // If for some reason the split failed and the token is empty
    if (!token) {
        return res.status(401).json({ msg: 'Token missing after Bearer' });
    }

    try {
        // Verify and decode the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        
        // Attach the decoded payload (user info) to the request
        req.user = decoded;
        next();
    } catch (err) {
        // If the token is invalid (bad signature) or expired, return 403 Forbidden 
        // 403 is often used for authorization failure on a protected resource, 
        // which matches the behavior you were observing.
        res.status(403).json({ msg: 'Token is invalid or expired.' }); 
    }
};