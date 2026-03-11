import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Star, X, Upload, Plus, Sparkles } from 'lucide-react';
import { reviewAPI } from '../services/api';

const ReviewForm = ({ productId, userId, onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [pros, setPros] = useState(['']);
  const [cons, setCons] = useState(['']);
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  const watchedPros = watch('pros');
  const watchedCons = watch('cons');

  const handleRatingClick = (value) => {
    setRating(value);
    setValue('rating', value, { shouldValidate: true });
  };

  const addPro = () => {
    setPros([...pros, '']);
  };

  const removePro = (index) => {
    if (pros.length > 1) {
      const newPros = pros.filter((_, i) => i !== index);
      setPros(newPros);
    }
  };

  const updatePro = (index, value) => {
    const newPros = [...pros];
    newPros[index] = value;
    setPros(newPros);
  };

  const addCon = () => {
    setCons([...cons, '']);
  };

  const removeCon = (index) => {
    if (cons.length > 1) {
      const newCons = cons.filter((_, i) => i !== index);
      setCons(newCons);
    }
  };

  const updateCon = (index, value) => {
    const newCons = [...cons];
    newCons[index] = value;
    setCons(newCons);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploadingImages(true);

    // Convert files to base64 data URLs for preview and storage
    const filePromises = files.map(file => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target.result); // This is the base64 data URL
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises)
      .then((base64Urls) => {
        setImages([...images, ...base64Urls]);
        setUploadingImages(false);
      })
      .catch((error) => {
        console.error('Error reading images:', error);
        alert('Failed to load images. Please try again.');
        setUploadingImages(false);
      });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const onSubmitForm = async (data) => {
    if (rating === 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const reviewData = {
        userId,
        rating,
        title: data.title,
        review: data.review,
        pros: pros.filter(p => p.trim() !== ''),
        cons: cons.filter(c => c.trim() !== ''),
        wouldRecommend: data.wouldRecommend || false,
        images
      };

      await reviewAPI.createReview(productId, reviewData);
      onSubmit?.();

      // Reset form
      setRating(0);
      setPros(['']);
      setCons(['']);
      setImages([]);
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 mb-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-slate-100">Write a Review</h3>
      </div>

      <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-8 relative z-10">
        {/* Star Rating */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
            Overall Rating <span className="text-red-400">*</span>
          </label>
          <div className="flex items-center gap-2 group">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => handleRatingClick(value)}
                onMouseEnter={() => setHoveredRating(value)}
                onMouseLeave={() => setHoveredRating(0)}
                className="focus:outline-none transition-transform hover:scale-110 active:scale-95 duration-200"
              >
                <Star
                  className={`w-8 h-8 transition-all duration-300 ${value <= (hoveredRating || rating)
                      ? 'fill-cyan-400 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                      : 'text-slate-700'
                    }`}
                />
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-3 text-lg font-bold text-cyan-300 animate-fadeIn">
                {rating} {rating === 1 ? 'star' : 'stars'}
              </span>
            )}
          </div>
          {errors.rating && (
            <p className="mt-2 text-sm text-red-400 font-medium">Please select a rating</p>
          )}
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">
            Review Title <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="title"
            {...register('title', { required: 'Title is required', maxLength: 200 })}
            className="w-full px-5 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:bg-slate-800 transition-all duration-300"
            placeholder="Summarize your experience (e.g., 'Best purchase ever!')"
          />
          {errors.title && (
            <p className="mt-2 text-sm text-red-400 font-medium">{errors.title.message}</p>
          )}
        </div>

        {/* Review Text */}
        <div>
          <label htmlFor="review" className="block text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">
            Detailed Review <span className="text-red-400">*</span>
          </label>
          <textarea
            id="review"
            {...register('review', { required: 'Review is required' })}
            rows={5}
            className="w-full px-5 py-4 bg-slate-800/50 border border-white/10 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:bg-slate-800 transition-all duration-300 resize-none leading-relaxed"
            placeholder="Share the details of your experience. What did you like or dislike?"
          />
          {errors.review && (
            <p className="mt-2 text-sm text-red-400 font-medium">{errors.review.message}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Pros */}
          <div>
            <label className="block text-sm font-semibold text-emerald-400 mb-3 uppercase tracking-wider">
              Pros
            </label>
            <div className="space-y-3">
              {pros.map((pro, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={pro}
                    onChange={(e) => updatePro(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-emerald-900/10 border border-emerald-500/20 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50 transition-all duration-300"
                    placeholder="What stood out?"
                  />
                  {pros.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePro(index)}
                      className="px-3 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addPro}
                className="flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-medium transition-colors p-1"
              >
                <Plus className="w-4 h-4" />
                Add Pro
              </button>
            </div>
          </div>

          {/* Cons */}
          <div>
            <label className="block text-sm font-semibold text-red-400 mb-3 uppercase tracking-wider">
              Cons
            </label>
            <div className="space-y-3">
              {cons.map((con, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={con}
                    onChange={(e) => updateCon(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-red-900/10 border border-red-500/20 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-red-500/30 focus:border-red-500/50 transition-all duration-300"
                    placeholder="What could be better?"
                  />
                  {cons.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCon(index)}
                      className="px-3 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addCon}
                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 font-medium transition-colors p-1"
              >
                <Plus className="w-4 h-4" />
                Add Con
              </button>
            </div>
          </div>
        </div>

        {/* Would Recommend */}
        <div className="flex items-center p-4 bg-slate-800/30 rounded-xl border border-white/5">
          <input
            type="checkbox"
            id="wouldRecommend"
            {...register('wouldRecommend')}
            className="w-5 h-5 text-indigo-500 border-slate-600 rounded focus:ring-indigo-500/50 bg-slate-700"
          />
          <label htmlFor="wouldRecommend" className="ml-3 text-sm font-medium text-slate-300 cursor-pointer">
            Would you recommend this product to a friend?
          </label>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
            Add Photos
          </label>
          <div className="space-y-4">
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-700 rounded-2xl cursor-pointer hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-300 group">
              <div className="flex flex-col items-center justify-center">
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 mb-3 transition-colors" />
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-300">
                  {uploadingImages ? 'Uploading...' : 'Click to upload images'}
                </span>
                <span className="text-xs text-slate-600 mt-1">
                  Supports JPG, PNG (Max 5MB)
                </span>
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploadingImages}
              />
            </label>
            {images.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {images.map((image, index) => (
                  <div key={index} className="relative w-24 h-24 rounded-xl overflow-hidden border border-white/10 shadow-lg group">
                    <img
                      src={image}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-red-500 transition-colors backdrop-blur-sm"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4 pt-4 border-t border-white/5">
          <button
            type="submit"
            disabled={isSubmitting || rating === 0}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform active:scale-95"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-3.5 border border-white/10 text-slate-300 rounded-xl font-bold hover:bg-white/5 hover:text-white transition-all duration-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
