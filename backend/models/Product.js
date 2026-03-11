const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  images: [{
    type: String
  }],
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  ratingDistribution: {
    '5': { type: Number, default: 0 },
    '4': { type: Number, default: 0 },
    '3': { type: Number, default: 0 },
    '2': { type: Number, default: 0 },
    '1': { type: Number, default: 0 }
  },
  aiFeedback: {
    type: String,
    default: null
  },
  aiFeedbackGenerated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Method to recalculate average rating
productSchema.methods.calculateAverageRating = function() {
  const distribution = this.ratingDistribution;
  const total = distribution['5'] + distribution['4'] + distribution['3'] + 
                distribution['2'] + distribution['1'];
  
  if (total === 0) {
    this.averageRating = 0;
    this.totalReviews = 0;
    return;
  }
  
  const weightedSum = (distribution['5'] * 5) + (distribution['4'] * 4) + 
                     (distribution['3'] * 3) + (distribution['2'] * 2) + 
                     (distribution['1'] * 1);
  
  this.averageRating = (weightedSum / total).toFixed(1);
  this.totalReviews = total;
};

module.exports = mongoose.model('Product', productSchema);
