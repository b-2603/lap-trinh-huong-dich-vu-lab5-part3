const express = require('express');
const router = express.Router();
const indexController = require('../controllers/indexController');

router.get('/', indexController.home);

// Redirect /register and /login to /auth/register and /auth/login
router.get('/register', (req, res) => res.redirect('/auth/register'));
router.get('/login', (req, res) => res.redirect('/auth/login'));

module.exports = router;
