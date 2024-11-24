require('dotenv').config();
const jwt = require('jsonwebtoken');
const { User } = require('../model/user');
const Token = require('../model/tokenModel');

const authenticate = (req, res, next) => {
    //console.log(`Access Token: ${req.cookies.accessToken || 'No access token'}`);
    const authHeader = req.cookies.accessToken;
    if (!authHeader) {
        req.authError = 'Invalid token';
        return next();
    }
    try {
        const decoded = jwt.verify(req.cookies.accessToken, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        return next();
    } catch (err) {
        req.authError = 'Invalid token';
        return next();
    }
}

const checkRefreshToken = async (req, res, next) => {

    if (!req.authError) return next(); // Skip if no authentication error from the previous middleware
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken)
        return res.status(401).json({ error: 'Refresh token required' });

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
            const payload = { username: user.username, email: user.email, user_id: user._id };
            const newAccessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15s' });
            req.user = payload;
            res.cookie('accessToken', newAccessToken, {
                httpOnly: true,      // Cannot be accessed by JavaScript
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'Strict',  // CSRF protection, use 'Lax' if needed
                maxAge: 15 * 60 * 1000, // 15 min expiration
            });

            next();
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { authenticate, checkRefreshToken };