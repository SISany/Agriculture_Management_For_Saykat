const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, category, price, quantity, unit, image, organic, harvestDate, location } = req.body;

    const product = await Product.create({
      name,
      description,
      category,
      price,
      quantity,
      unit,
      image,
      organic,
      harvestDate,
      location,
      farmer: req.user._id
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const { category, search, organic, farmer } = req.query;
    let query = { available: true };

    if (category) query.category = category;
    if (organic === 'true') query.organic = true;
    if (farmer) query.farmer = farmer;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query)
      .populate('farmer', 'name farmName farmLocation')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFarmerProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'name farmName farmLocation phone');
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments({ farmer: req.user._id });
    const availableProducts = await Product.countDocuments({ farmer: req.user._id, available: true });
    const totalValue = await Product.aggregate([
      { $match: { farmer: req.user._id } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$price', '$quantity'] } } } }
    ]);
    const categoryStats = await Product.aggregate([
      { $match: { farmer: req.user._id } },
      { $group: { _id: '$category', count: { $sum: 1 }, totalQuantity: { $sum: '$quantity' } } }
    ]);

    res.json({
      totalProducts,
      availableProducts,
      totalValue: totalValue[0]?.total || 0,
      categoryStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
