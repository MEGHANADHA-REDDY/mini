import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2, Image as ImageIcon } from 'lucide-react';

const ReviewCard = ({ review, onVote }) => {
  const [isVoting, setIsVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = async () => {
    if (hasVoted || isVoting) return;

    setIsVoting(true);
    try {
      await onVote(review._id, 'upvote');
      setHasVoted(true);
    } catch (error) {
      console.error('Error voting:', error);
    } finally {
      setIsVoting(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating
            ? 'fill-cyan-400 text-cyan-400 drop-shadow-[0_0_2px_rgba(34,211,238,0.8)]'
            : 'text-slate-700'
          }`}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getUserInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group hover:-translate-y-1 hover:border-indigo-500/30">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-white/5">
            {review.user?.avatar ? (
              <img
                src={review.user.avatar}
                alt={review.user.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              getUserInitials(review.user?.name || 'U')
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-bold text-slate-200 text-sm">
                {review.user?.name || 'Anonymous'}
              </span>
              {review.verifiedPurchase && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-900/20 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {renderStars(review.rating)}
              </div>
              <span className="text-xs text-slate-500">
                {formatDate(review.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h4 className="font-bold text-lg text-slate-100 mb-2">
        {review.title}
      </h4>

      {/* Review Text */}
      <p className="text-slate-400 mb-5 whitespace-pre-wrap leading-relaxed text-sm">
        {review.review}
      </p>

      {/* Pros and Cons */}
      {(review.pros?.length > 0 || review.cons?.length > 0) && (
        <div className="grid gap-3 mb-5">
          {review.pros?.length > 0 && (
            <div className="bg-emerald-900/10 rounded-xl p-3 border border-emerald-500/10">
              <h5 className="font-bold text-emerald-400 mb-2 text-xs uppercase tracking-wider">Pros</h5>
              <ul className="space-y-1.5">
                {review.pros.map((pro, index) => (
                  <li key={index} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="leading-relaxed">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {review.cons?.length > 0 && (
            <div className="bg-red-900/10 rounded-xl p-3 border border-red-500/10">
              <h5 className="font-bold text-red-400 mb-2 text-xs uppercase tracking-wider">Cons</h5>
              <ul className="space-y-1.5">
                {review.cons.map((con, index) => (
                  <li key={index} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-red-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    <span className="leading-relaxed">{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Recommendation */}
      {review.wouldRecommend && (
        <div className="mb-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 bg-blue-900/20 px-3 py-1.5 rounded-full border border-blue-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Would recommend
          </span>
        </div>
      )}

      {/* Images */}
      {review.images?.length > 0 && (
        <div className="mb-5">
          <div className="flex flex-wrap gap-2">
            {review.images.map((image, index) => (
              <div
                key={index}
                className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10 cursor-pointer hover:opacity-80 transition-all duration-300 hover:scale-105 shadow-md group/image"
              >
                <img
                  src={image}
                  alt={`Review image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Helpful Button */}
      <div className="flex items-center justify-end pt-4 border-t border-white/5">
        <button
          onClick={handleVote}
          disabled={hasVoted || isVoting}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 active:scale-95 ${hasVoted
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 cursor-not-allowed'
              : 'bg-slate-800/50 text-slate-400 border border-white/5 hover:bg-slate-700 hover:text-white hover:border-white/20'
            }`}
        >
          <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-current' : ''}`} />
          <span>Helpful</span>
          {review.helpfulCount > 0 && (
            <span className="bg-white/10 px-1.5 py-0.5 rounded-md text-[10px]">{review.helpfulCount}</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
