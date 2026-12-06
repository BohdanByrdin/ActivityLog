const express = require('express');
const router = express.Router();
const ctrlActivities = require('../controllers/activities');
const ctrlAuth = require('../controllers/auth');

/* Home page: Dashboard when logged in, otherwise Registration */
router.get('/', (req, res) => res.redirect(req.isAuthenticated() ? '/dashboard' : '/register'));

/* Activities pages (login required) */
router.get('/dashboard', ctrlAuth.requireLogin, ctrlActivities.dashboard);

/* Auth pages */
router.get('/register', ctrlAuth.register);
router.post('/register', ctrlAuth.doRegister);
router.get('/login', ctrlAuth.login);
router.post('/login', ctrlAuth.doLogin);
router.get('/logout', ctrlAuth.logout);

module.exports = router;