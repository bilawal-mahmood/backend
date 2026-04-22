const Product = require("../models/Product");

// GET
const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// POST
const addProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

module.exports = { getProducts, addProduct };