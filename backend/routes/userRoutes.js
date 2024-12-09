const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, userUpdate, userDelete, getUserInfo, getCurrentUser, logoutUser } = require('../controllers/userController');
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         username:
 *           type: string
 *         hashedPassword:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         city:
 *           type: string
 *         region:
 *           type: string
 *         fullName:
 *           type: string
 */

/**
 * @swagger
 * /user/sign-up:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               city:
 *                 type: string
 *               region:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Server error
 */
router.post('/sign-up', registerUser);

/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: Login a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged in successfully
 *       400:
 *         description: Invalid username or password
 *       500:
 *         description: Server error
 */
router.post('/login', loginUser);

// All routes below this require authentication
router.use(authenticate, checkRefreshToken)

/**
 * @swagger
 * /user/getUserID:
 *   post:
 *     summary: Get user ID by username
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *     responses:
 *       200:
 *         description: User ID found
 *       400:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.post('/getUserID', getUserByName);

/**
 * @swagger
 * /user/deleteUser:
 *   post:
 *     summary: Delete a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       400:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.post('/deleteUser', userDelete);

/**
 * @swagger
 * /user/updateUser:
 *   post:
 *     summary: Update user information
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               city:
 *                 type: string
 *               region:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: User information updated
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Server error
 */
router.post('/updateUser', userUpdate);

/**
 * @swagger
 * /user/logout:
 *   post:
 *     summary: Logout a user
 *     tags: [Users]
 *     responses:
 *       204:
 *         description: User logged out successfully
 *       500:
 *         description: Server error
 */
router.post('/logout', logoutUser);

/**
 * @swagger
 * /user/getUserInfo:
 *   get:
 *     summary: Get user information
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: User information found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/getUserInfo', getUserInfo);

/**
 * @swagger
 * /user/whoami:
 *   get:
 *     summary: Get current user information
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Current user information found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/whoami', getCurrentUser);

module.exports = router;