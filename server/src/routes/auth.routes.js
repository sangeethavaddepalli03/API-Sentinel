const { Router } = require('express');
const controller = require('../controllers/auth.controller');
const schemas = require('../validators/auth.validator');
const validate = require('../middleware/validate');
const authenticate = require('../middleware/authenticate');
const limiter = require('../middleware/authLimiter');

const router = Router();

router.post('/register', limiter, validate(schemas.register), controller.register);
router.post('/login', limiter, validate(schemas.login), controller.login);
router.post('/logout',authenticate, controller.logout);
router.get('/me', authenticate, controller.getProfile);
router.patch(
  '/me',
  authenticate,
  validate(schemas.updateProfile),
  controller.updateProfile,
);
router.put(
  '/password',
  limiter,
  authenticate,
  validate(schemas.changePassword),
  controller.changePassword,
);

module.exports = router;
