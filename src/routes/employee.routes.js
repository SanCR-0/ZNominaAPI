const router = require('express').Router();

const controller =
  require('../controllers/employee.controller');

const auth =
  require('../middleware/auth');


router.get(
  '/',
  auth,
  controller.getAll
);

router.post(
  '/',
  auth,
  controller.create
);

router.put(
  '/:id',
  auth,
  controller.update
);

router.delete(
  '/:id',
  auth,
  controller.remove
);

router.patch(
  '/restore/:id',
  auth,
  controller.restore
);

module.exports = router;