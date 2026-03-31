'use strict';

const router = require('express').Router();
const AuthController = require('../controllers/authController');
const authValidation = require('../validations/authValidation');
const validate       = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { authLimiter }  = require('../middlewares/rateLimiter');

router.post('/register', authLimiter, authValidation.register, validate, AuthController.register);
router.post('/login',    authLimiter, authValidation.login,    validate, AuthController.login);
router.post('/refresh',  authValidation.refresh, validate, AuthController.refresh);
router.post('/logout',   AuthController.logout);
router.get('/me',        authenticate, AuthController.me);

module.exports = router;
