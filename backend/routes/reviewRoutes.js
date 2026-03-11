const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// POST /api/products/:productId/reviews
router.post('/products/:productId/reviews', reviewController.createReview);

// GET /api/products/:productId/reviews
router.get('/products/:productId/reviews', reviewController.getReviews);

// PATCH /api/reviews/:reviewId/vote
router.patch('/reviews/:reviewId/vote', reviewController.voteReview);

module.exports = router;
