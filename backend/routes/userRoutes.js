const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, userUpdate, userDelete, getUserInfo, getCurrentUser, logoutUser } = require('../controllers/userController');
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

/**
 * @swagger
 * /user/sign-up:
 *  post:
 *   summary: Register a new user
 *   respones:
 *   200:
 *   description: User registered successfully
 */

router.post('/sign-up', registerUser);

/**
 * @swagger
 * /user/login:
 * post:
 * summary: Login a user
 * responses:
 * 200:
 * description: User logged in successfully
 */
router.post('/login', loginUser);

// All routes below this require authentication
router.use(authenticate, checkRefreshToken)

/**
 * @swagger
 * /user/getUserID:
 * post:
 * summary: Get user ID by username
 * responses:
 * 200:
 * description: User ID found
 */
router.post('/getUserID',  getUserByName);


/**
 * @swagger
 * /user/deleteUser:
 * post:
 * summary: Delete a user
 * responses:
 * 200:
 * description: User deleted successfully
 */
router.post('/deleteUser', userDelete);

/**
 * @swagger
 * /user/updateUser:
 * post:
 * summary: Update user information
 * responses:
 * 200:
 * description: User information updated
 */
router.post('/updateUser', userUpdate);

/**
 * @swagger
 * /user/logout:
 * post:
 * summary: Logout a user
 * responses:
 * 200:
 * description: User logged out successfully
 */
router.post('/logout', logoutUser);


/**
 * @swagger
 * /user/getUserInfo:
 * get:
 * summary: Get user information
 * responses:
 * 200:
 * description: User information found
 */
router.get('/getUserInfo', getUserInfo);

/**
 *  @swagger
 * /user/whoami:
 * get:
 * summary: Get current user information
 * responses:
 * 200:
 * description: Current user information found
 */

router.get("/whoami", getCurrentUser);

module.exports = router;