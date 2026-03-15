import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from 'lucide-react';
import { InteractiveStarRating } from '../components/StarRating';
import { PROVIDERS } from '../data/dummyData';
import { useApp } from '../context/AppContext';

export default function RateReviewScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useApp();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const provider = PROVIDERS.find(p => p.id === id);

  const handleSubmit = () => {
    if (rating === 0) return;
    setSubmitted(true);
    showToast(t('toast_review_submitted'));
    setTimeout(() => navigate('/my-bookings'), 1500);
  };

  if (submitted) {
    return (
      <div className="screen items-center justify-center bg-white px-6 text-center">
        <div className="text-7xl mb-6">🎉</div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">Thank You!</h2>
        <p className="text-gray-500">Your review has been submitted successfully.</p>
        <div className="mt-4 flex justify-center gap-1">
          {Array(rating).fill(0).map((_, i) => <span key={i} className="text-3xl">⭐</span>)}
        </div>
      </div>
    );
  }

  return (
    <div className="screen bg-white">
      {/* Header */}
      <div className="flex items-center px-4 pt-12 pb-4 gap-3">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-card flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">{t('rate_review')}</h1>
      </div>

      <div className="px-6 flex-1">
        {/* Provider Info */}
        {provider && (
          <div className="card mb-6 flex items-center gap-4">
            <img src={provider.avatar} alt={provider.name} className="w-16 h-16 rounded-2xl object-cover" />
            <div>
              <p className="font-bold text-gray-900">{provider.name}</p>
              <p className="text-sm text-gray-500">{provider.category}</p>
            </div>
          </div>
        )}

        {/* Rating Stars */}
        <div className="card mb-6 flex flex-col items-center py-6">
          <p className="text-base font-semibold text-gray-700 mb-4">{t('rate_experience')}</p>
          <InteractiveStarRating value={rating} onChange={setRating} size={44} />
          <p className="text-sm text-gray-500 mt-3">
            {rating === 0 ? 'Tap to rate' :
             rating === 1 ? '😞 Poor' :
             rating === 2 ? '😐 Fair' :
             rating === 3 ? '🙂 Good' :
             rating === 4 ? '😊 Very Good' :
             '🤩 Excellent!'}
          </p>
        </div>

        {/* Review Text */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-700 mb-2">{t('your_review')}</p>
          <textarea
            value={review}
            onChange={e => setReview(e.target.value)}
            placeholder={t('review_placeholder')}
            className="input-field min-h-[120px] resize-none"
            rows={4}
          />
          <p className="text-xs text-gray-400 mt-1 text-right">{review.length}/500</p>
        </div>

        {/* Quick Tags */}
        <div className="mb-6">
          <p className="text-xs text-gray-500 mb-2">Quick tags (optional)</p>
          <div className="flex flex-wrap gap-2">
            {['Professional', 'On time', 'Quality work', 'Good value', 'Would hire again'].map(tag => (
              <button
                key={tag}
                onClick={() => setReview(r => r ? r + ', ' + tag : tag)}
                className="chip text-xs"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t('submit')} Review
        </button>
      </div>
    </div>
  );
}
