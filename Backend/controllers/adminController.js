const User = require('../models/User');
const Order = require('../models/Order');

exports.getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};

exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('patient').populate('tests.test');
  res.json(orders);
};
