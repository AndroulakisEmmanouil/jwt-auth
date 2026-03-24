const express = require('express');
const { register, login } = require('../controllers/authController');
const router = express.Router();
router.post('/register', register);

module.exports = router;

router.post('/login',login);

const authMiddleware = require('../middlewares/authMiddleware');

router.get('/profile', authMiddleware, (req, res) => {
    res.json({ message: 'Welcome to your profile', user: req.user });
});
