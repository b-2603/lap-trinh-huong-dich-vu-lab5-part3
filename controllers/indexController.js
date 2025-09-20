const Supplier = require('../models/Supplier');

exports.home = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('index', { suppliers });
};
