const Review = require('../models/Review');
const Product = require('../models/Product');
const User = require('../models/User');
const mongoose = require('mongoose');
const { getOrCreateDefaultUser } = require('../utils/userUtils');

// Create a new review
exports.createReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId, rating, title, review, pros, cons, wouldRecommend, images } = req.body;

    // Validate required fields
    if (!rating || !title || !review) {
      return res.status(400).json({ 
        error: 'Rating, title, and review are required' 
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Get or create user (for development/testing)
    let user;
    if (userId) {
      user = await User.findById(userId);
      if (!user) {
        // If user ID provided but not found, try to get default user
        user = await getOrCreateDefaultUser();
      }
    } else {
      // If no userId provided, use default user
      user = await getOrCreateDefaultUser();
    }
    
    // Use the user's ID (either found or created)
    const actualUserId = user._id;

    // Check if user already reviewed this product
    const existingReview = await Review.findOne({ 
      product: productId, 
      user: actualUserId 
    });
    
    if (existingReview) {
      // Update existing review
      const oldRating = existingReview.rating;
      
      existingReview.rating = rating;
      existingReview.title = title;
      existingReview.review = review;
      existingReview.pros = pros || [];
      existingReview.cons = cons || [];
      existingReview.wouldRecommend = wouldRecommend || false;
      existingReview.images = images || [];
      
      await existingReview.save();

      // Update product rating distribution
      if (oldRating !== rating) {
        product.ratingDistribution[oldRating.toString()] = 
          Math.max(0, product.ratingDistribution[oldRating.toString()] - 1);
        product.ratingDistribution[rating.toString()] = 
          (product.ratingDistribution[rating.toString()] || 0) + 1;
        product.calculateAverageRating();
        await product.save();
      }

      const populatedReview = await Review.findById(existingReview._id)
        .populate('user', 'name email avatar');

      return res.status(200).json({
        message: 'Review updated successfully',
        review: populatedReview
      });
    }

    // Create new review
    const newReview = new Review({
      product: productId,
      user: actualUserId,
      rating,
      title,
      review,
      pros: pros || [],
      cons: cons || [],
      wouldRecommend: wouldRecommend || false,
      images: images || [],
      verifiedPurchase: true // Mock: assume verified for now
    });

    await newReview.save();

    // Update product rating distribution
    product.ratingDistribution[rating.toString()] = 
      (product.ratingDistribution[rating.toString()] || 0) + 1;
    product.calculateAverageRating();
    await product.save();

    // Populate user data
    const populatedReview = await Review.findById(newReview._id)
      .populate('user', 'name email avatar');

    res.status(201).json({
      message: 'Review created successfully',
      review: populatedReview
    });
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to create review', details: error.message });
  }
};

// Get reviews for a product
exports.getReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const { 
      page = 1, 
      limit = 10, 
      sort = 'recent', 
      filter = 'all',
      minRating = 0 
    } = req.query;

    // Build query
    const query = { product: productId };
    
    // Apply filters
    if (filter === 'withImages') {
      query.images = { $exists: true, $ne: [] };
    }
    
    if (minRating > 0) {
      query.rating = { $gte: parseInt(minRating) };
    }

    // Build sort
    let sortOption = {};
    switch (sort) {
      case 'highest':
        sortOption = { rating: -1, createdAt: -1 };
        break;
      case 'lowest':
        sortOption = { rating: 1, createdAt: -1 };
        break;
      case 'helpful':
        sortOption = { helpfulCount: -1, createdAt: -1 };
        break;
      case 'recent':
      default:
        sortOption = { createdAt: -1 };
        break;
    }

    // Calculate pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const reviews = await Review.find(query)
      .populate('user', 'name email avatar')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments(query);

    // Get rating distribution
    const distribution = await Review.aggregate([
      { $match: { product: new mongoose.Types.ObjectId(productId) } },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      }
    ]);

    const ratingDistribution = {
      '5': 0,
      '4': 0,
      '3': 0,
      '2': 0,
      '1': 0
    };

    distribution.forEach(item => {
      ratingDistribution[item._id.toString()] = item.count;
    });

    res.json({
      reviews,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalReviews: total,
        limit: limitNum
      },
      ratingDistribution
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews', details: error.message });
  }
};

// Vote on a review (mark as helpful)
exports.voteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { action } = req.body; // 'upvote' or 'downvote'

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    if (action === 'upvote') {
      review.helpfulCount += 1;
    } else if (action === 'downvote' && review.helpfulCount > 0) {
      review.helpfulCount -= 1;
    }

    await review.save();

    res.json({
      message: 'Vote recorded',
      helpfulCount: review.helpfulCount
    });
  } catch (error) {
    console.error('Error voting on review:', error);
    res.status(500).json({ error: 'Failed to vote on review', details: error.message });
  }
};
