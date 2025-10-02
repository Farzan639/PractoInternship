const Order = require('../models/Order');
const Test = require('../models/Test');

exports.createOrder = async (req, res) => {
  try {
    const { tests, prescriptionId } = req.body;
    const testDocs = await Promise.all(tests.map(id => Test.findById(id)));
    const items = testDocs.map(td => ({ test: td._id, price: td.price }));
    const amount = items.reduce((s,i)=>s + (i.price||0),0) * 100; // paise
    const order = await Order.create({
      patient: req.user._id,
      tests: items,
      prescription: prescriptionId || null,
      amount,
      currency: 'INR'
    });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Create order failed' });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ patient: req.user._id }).populate('tests.test').populate('prescription');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('patient').populate('tests.test');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed' });
  }
};
