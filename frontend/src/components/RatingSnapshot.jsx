import React from 'react';
import { Star } from 'lucide-react';

const RatingSnapshot = ({ averageRating, totalReviews, ratingDistribution }) => {
  const getPercentage = (count) => {
    if (totalReviews === 0) return 0;
    return Math.round((count / totalReviews) * 100);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-6 h-6 ${i < Math.round(rating)
            ? 'fill-cyan-400 text-cyan-400 drop-shadow-[0_0_4px_rgba(34,211,238,0.6)]'
            : 'text-slate-700'
          }`}
      />
    ));
  };

  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 shadow-xl">
      <h3 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-3">
        Customer Reviews
        <span className="text-sm font-normal text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full border border-white/5">
          Verified Feedback
        </span>
      </h3>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Average Rating Section */}
        <div className="flex-shrink-0 flex flex-col justify-center items-center md:items-start min-w-[200px]">
          <div className="text-center md:text-left">
            {/* Huge Rating Number */}
            <div className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-500 mb-2">
              {averageRating || '0.0'}
            </div>
            <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
              {renderStars(averageRating || 0)}
            </div>
            <div className="text-base text-slate-400 font-medium">
              Based on <span className="text-slate-200 font-bold">{totalReviews}</span> {totalReviews === 1 ? 'review' : 'reviews'}
            </div>
          </div>
        </div>

        {/* Rating Distribution - Thicker Progress Bars */}
        <div className="flex-1 w-full">
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = ratingDistribution?.[rating.toString()] || 0;
              const percentage = getPercentage(count);

              return (
                <div key={rating} className="flex items-center gap-4 group">
                  <div className="flex items-center gap-2 w-16">
                    <span className="text-base font-bold text-slate-300 w-4">{rating}</span>
                    <Star className="w-5 h-5 fill-cyan-400/20 text-cyan-400/50 group-hover:fill-cyan-400 group-hover:text-cyan-400 transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    {/* Thicker progress bar with glass effect */}
                    <div className="w-full bg-slate-800/50 rounded-full h-3 overflow-hidden border border-white/5">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(6,182,212,0.3)] relative overflow-hidden"
                        style={{ width: `${percentage}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-400 w-12 text-right">
                    {percentage}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingSnapshot;
