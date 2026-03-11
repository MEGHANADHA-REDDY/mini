import React, { useState, useEffect } from 'react';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';
import { Plus, ArrowLeft, Star, Sparkles, X } from 'lucide-react';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductDetail = ({ productId, onBack }) => {
  const { user } = useAuth();
  const userId = user?._id;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productAPI.getProductById(productId);
      setProduct(data.product);
    } catch (err) {
      setError('Failed to load product. Please try again.');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = () => {
    setShowReviewForm(false);
    fetchProduct(); // Refresh product data to update ratings
    setRefreshTrigger(prev => prev + 1); // Trigger review list refresh
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < Math.round(rating)
            ? 'fill-cyan-400 text-cyan-400 drop-shadow-[0_0_2px_rgba(34,211,238,0.8)]'
            : 'text-slate-600'
          }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 animate-pulse shadow-xl">
          <div className="h-10 bg-slate-800/50 rounded-2xl w-1/2 mb-6"></div>
          <div className="h-5 bg-slate-800/50 rounded w-3/4 mb-3"></div>
          <div className="h-5 bg-slate-800/50 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-900/20 border border-red-500/30 rounded-3xl p-8 shadow-xl backdrop-blur-md">
          <p className="text-red-300 font-semibold text-lg">{error || 'Product not found'}</p>
          {onBack && (
            <button
              onClick={onBack}
              className="mt-6 text-base text-red-400 hover:text-red-200 font-semibold underline decoration-red-400/50"
            >
              ← Back to Products
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-all duration-300 font-semibold hover:gap-3 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </button>
      )}

      {/* Product Info Section */}
      <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 mb-10 shadow-xl relative overflow-hidden">
        {/* Background Gradient Mesh */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          {/* Product Images */}
          <div>
            {product.images && product.images.length > 0 ? (
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {product.images.slice(1, 5).map((image, index) => (
                      <div key={index} className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-md hover:shadow-lg transition-transform cursor-pointer hover:scale-105 hover:border-indigo-500/50">
                        <img
                          src={image}
                          alt={`${product.name} ${index + 2}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-square rounded-2xl bg-slate-800/50 flex items-center justify-center border border-white/5">
                <span className="text-slate-500 font-medium">No image available</span>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 tracking-tight leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-1.5 p-2 bg-slate-800/50 rounded-lg border border-white/5">
                {renderStars(product.averageRating || 0)}
              </div>
              <span className="text-2xl font-bold text-slate-200">
                {product.averageRating || '0.0'}
              </span>
              <span className="text-slate-400 font-medium">
                ({product.totalReviews || 0} {product.totalReviews === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            {/* Price */}
            <div className="mb-8 p-4 bg-gradient-to-r from-indigo-500/10 to-transparent rounded-2xl border border-indigo-500/20 inline-block">
              <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">
                ${product.price?.toFixed(2) || '0.00'}
              </span>
            </div>

            {/* AI Feedback */}
            {product.aiFeedback && (
              <div className="mb-10 p-6 bg-slate-800/40 rounded-2xl border border-indigo-500/20 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>
                <div className="flex items-start gap-4 relative z-10">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-indigo-300 mb-2 uppercase tracking-wider text-xs">AI Product Insight</h3>
                    <p className="text-base text-slate-300 leading-relaxed font-light">{product.aiFeedback}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-slate-200 mb-4 border-b border-white/10 pb-2">Description</h2>
              <p className="text-slate-400 leading-relaxed text-base">{product.description}</p>
            </div>

            {/* Write Review Button - Premium CTA */}
            {!showReviewForm && (
              <div className="mt-8">
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="group relative flex items-center gap-3 bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 border border-white/10 hover:border-indigo-500/50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-80 group-hover:opacity-100 transition-opacity"></div>
                  <Plus className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Write a Review</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Form - Floating Layout */}
      {showReviewForm && (
        <div className="mb-12 animate-slideDown">
          <div className="bg-slate-900/60 backdrop-blur-md border border-indigo-500/30 rounded-3xl p-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 pointer-events-none"></div>
            <ReviewForm
              productId={product?._id || '507f1f77bcf86cd799439012'}
              userId={userId}
              onSubmit={handleReviewSubmit}
              onCancel={() => setShowReviewForm(false)}
            />
          </div>
        </div>
      )}

      {/* Reviews List */}
      <ReviewList
        productId={product?._id || '507f1f77bcf86cd799439012'}
        product={product}
        refreshTrigger={refreshTrigger}
      />
    </div>
  );
};

export default ProductDetail;
