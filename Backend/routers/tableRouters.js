const express = require('express');
const router = express.Router();
const {
  getTables,
  createTable,
  updateTable,
  deleteTable,
} = require('../controllers/tablecontrollers');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/').get(getTables).post(protect, authorize('admin', 'manager'), createTable);
router
  .route('/:id')
  .patch(protect, authorize('admin', 'manager', 'staff'), updateTable)
  .delete(protect, authorize('admin'), deleteTable);

module.exports = router;
