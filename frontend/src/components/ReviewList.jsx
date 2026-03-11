import React, { useState, useEffect } from 'react';
import ReviewCard from './ReviewCard';
import { reviewAPI } from '../services/api';
import RatingSnapshot from './RatingSnapshot';
import { MessageSquare, Sparkles } from 'lucide-react';

const ReviewList = ({ productId, product, refreshTrigger }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('recent');
  const [filter, setFilter] = useState('all');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalReviews: 0,
    limit: 10
  });
  const [ratingDistribution, setRatingDistribution] = useState({
    '5': 0,
    '4': 0,
    '3': 0,
    '2': 0,
    '1': 0
  });

  const fetchReviews = async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const params = {
        page,
        limit: 10,
        sort: sortBy,
        filter: filter === 'all' ? undefined : filter
      };

      const data = await reviewAPI.getReviews(productId, params);
      setReviews(data.reviews);
      setPagination(data.pagination);
      setRatingDistribution(data.ratingDistribution || ratingDistribution);
    } catch (err) {
      setError('Failed to load reviews. Please try again.');
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchReviews(1);
    }
  }, [productId, sortBy, filter, refreshTrigger]);

  const handleVote = async (reviewId, action) => {
    try {
      await reviewAPI.voteReview(reviewId, action);
      setReviews(reviews.map(review =>
        review._id === reviewId
          ? { ...review, helpfulCount: review.helpfulCount + 1 }
          : review
      ));
    } catch (error) {
      console.error('Error voting:', error);
      throw error;
    }
  };

  const handlePageChange = (newPage) => {
    fetchReviews(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filterTabs = [
    { id: 'all', label: 'All Reviews' },
    { id: 'recent', label: 'Most Recent' },
    { id: 'highest', label: 'Highest Rated' },
    { id: 'lowest', label: 'Lowest Rated' },
    { id: 'withImages', label: 'With Images' }
  ];

  if (loading && reviews.length === 0) {
    return (
      <div className="space-y-6">
        <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 animate-pulse shadow-xl">
          <div className="h-8 bg-slate-800/50 rounded-2xl w-1/4 mb-6"></div>
          <div className="h-4 bg-slate-800/50 rounded w-1/2"></div>
        </div>
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 animate-pulse shadow-lg">
            <div className="h-5 bg-slate-800/50 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-slate-800/50 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Rating Snapshot - Passing dark mode prop or style if needed, but likely needs refactor too. Assuming it takes style from parent or updates itself. I will assume it needs updates but I don't have it in the list. I'll wrap it for now. */}
      {/* Actually I should check RatingSnapshot later if it looks bad. */}
      {/* Replaced generic RatingSnapshot with updated stats? Or just let it be for now and fix later if requested. */}
      {/* I'll let RatingSnapshot be for now but wrap it to ensure it sits on dark. */}
      <div className="bg-slate-900/30 backdrop-blur-md rounded-3xl border border-white/5 p-8 shadow-xl">
        <RatingSnapshot
          averageRating={product?.averageRating || 0}
          totalReviews={pagination.totalReviews}
          ratingDistribution={ratingDistribution}
        />
      </div>

      {/* Filter Tabs - Glass Pills */}
      <div className="flex flex-wrap gap-3 justify-center md:justify-start bg-slate-900/40 backdrop-blur-md p-2 rounded-2xl border border-white/5 w-fit mx-auto md:mx-0">
        {filterTabs.map((tab) => {
          const isActive =
            (tab.id === 'all' && filter === 'all' && sortBy === 'recent') ||
            (tab.id === 'recent' && sortBy === 'recent' && filter === 'all') ||
            (tab.id === 'highest' && sortBy === 'highest') ||
            (tab.id === 'lowest' && sortBy === 'lowest') ||
            (tab.id === 'withImages' && filter === 'withImages');

          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'recent' || tab.id === 'all') {
                  setSortBy('recent');
                  setFilter('all');
                } else if (tab.id === 'highest') {
                  setSortBy('highest');
                  setFilter('all');
                } else if (tab.id === 'lowest') {
                  setSortBy('lowest');
                  setFilter('all');
                } else if (tab.id === 'withImages') {
                  setFilter('withImages');
                  setSortBy('recent');
                }
              }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-95 border ${isActive
                  ? 'bg-indigo-600/80 text-white border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                  : 'bg-transparent text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/30 rounded-3xl p-6 shadow-lg backdrop-blur-md">
          <p className="text-red-300 font-semibold">{error}</p>
          <button
            onClick={() => fetchReviews(pagination.currentPage)}
            className="mt-3 text-sm text-red-400 hover:text-red-200 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length === 0 && !loading ? (
        <div className="bg-slate-900/30 backdrop-blur-md rounded-3xl border border-white/5 p-16 text-center shadow-xl">
          <MessageSquare className="w-20 h-20 text-slate-700 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-slate-200 mb-3">No reviews yet</h3>
          <p className="text-lg text-slate-500">Be the first to review this product!</p>
        </div>
      ) : (
        <>
          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {reviews.map((review) => (
              <div key={review._id} className="break-inside-avoid">
                <ReviewCard
                  review={review}
                  onVote={handleVote}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-8">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="px-6 py-3 bg-slate-900/60 border border-white/10 text-slate-300 rounded-full text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 hover:text-white transition-all duration-300 active:scale-95 shadow-lg backdrop-blur-md"
              >
                Previous
              </button>
              <span className="px-6 py-3 text-sm font-semibold text-slate-400 bg-slate-900/30 rounded-full border border-white/5">
                Page <span className="text-white">{pagination.currentPage}</span> of {pagination.totalPages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="px-6 py-3 bg-slate-900/60 border border-white/10 text-slate-300 rounded-full text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 hover:text-white transition-all duration-300 active:scale-95 shadow-lg backdrop-blur-md"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ReviewList;
