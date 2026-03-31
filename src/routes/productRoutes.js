'use strict';

const router            = require('express').Router();
const ProductController = require('../controllers/productController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate          = require('../middlewares/validate');
const { productValidation } = require('../validations/entityValidations');

router.use(authenticate);

router.get('/',    ProductController.list);
router.post('/',   productValidation.create, validate, ProductController.create);
router.get('/:id', ProductController.get);
router.put('/:id', productValidation.update, validate, ProductController.update);
router.delete('/:id', authorize('admin','manager'), ProductController.remove);

module.exports = router;
