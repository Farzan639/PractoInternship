const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/auth');
const { getUsers, deleteUser, getAllOrders } = require('../controllers/adminController');

router.get('/users', protect, authorizeRoles('admin'), getUsers);
router.delete('/users/:id', protect, authorizeRoles('admin'), deleteUser);
router.get('/orders', protect, authorizeRoles('admin'), getAllOrders);

module.exports = router;
