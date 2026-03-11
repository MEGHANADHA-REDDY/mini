const Product = require('../models/Product');
const { generateProductFeedback } = require('../services/geminiService');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 })
      .select('-ratingDistribution'); // Exclude distribution for list view

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch products', 
      details: error.message 
    });
  }
};

// Get single product by ID
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    res.json({
      success: true,
      product
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch product', 
      details: error.message 
    });
  }
};

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, images } = req.body;

    // Validate required fields
    if (!name || !description || price === undefined) {
      return res.status(400).json({ 
        success: false,
        error: 'Name, description, and price are required' 
      });
    }

    // Validate price
    if (price < 0) {
      return res.status(400).json({ 
        success: false,
        error: 'Price must be a positive number' 
      });
    }

    const product = new Product({
      name,
      description,
      price: parseFloat(price),
      images: images || [],
      averageRating: 0,
      totalReviews: 0,
      ratingDistribution: {
        '5': 0,
        '4': 0,
        '3': 0,
        '2': 0,
        '1': 0
      }
    });

    await product.save();

    // Generate AI feedback asynchronously (don't block response)
    generateProductFeedback(product)
      .then((feedback) => {
        if (feedback) {
          product.aiFeedback = feedback;
          product.aiFeedbackGenerated = true;
          product.save().catch(err => console.error('Error saving AI feedback:', err));
        }
      })
      .catch(err => console.error('Error generating AI feedback:', err));

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create product', 
      details: error.message 
    });
  }
};

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, images } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = parseFloat(price);
    if (images !== undefined) product.images = images;

    await product.save();

    res.json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update product', 
      details: error.message 
    });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    await Product.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete product', 
      details: error.message 
    });
  }
};
