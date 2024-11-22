require('dotenv').config(); 
const jwt = require('jsonwebtoken');
const User = require('../model/user');
const Token = require('../model/tokenModel');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token) {
        return res.status(403).send('A token is required for authentication');
    }
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        return next();
    } catch (err) {
        req.authError = 'Invalid token';
        return next();
    }
}

const checkRefreshToken = async (req, res, next) => {
    if (!req.authError) return next(); // Skip if no authentication error from the previous middleware

    const refreshToken = req.headers['refreshtoken'];

    console.log("refresh token: ", refreshToken)
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token required' });

    try {
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async (err, decodedRefreshToken) => {
            if (err) return res.status(403).json({ error: 'Invalid refresh token' });

            const tokenDoc = await Token.findOne({ token: refreshToken });
            if (!tokenDoc) {
                return res.status(403).json({ error: 'Refresh token not recognized' });
            }

            const user = await User.findById(tokenDoc.userId);
            if (!user) {
                return res.status(403).json({ error: 'User not found for this refresh token' });
            }

            // Generate a new access token
            const payload = { username: user.username, email: user.email };
            const newAccessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

            // Attach new token to the response header
            res.setHeader('Authorization', `Bearer ${newAccessToken}`);
            req.user = payload; // Set user info for downstream use

            next();
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = verifyToken, checkRefreshToken;