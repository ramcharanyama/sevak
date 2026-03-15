import { Star } from 'lucide-react';

export default function StarRating({ rating, max = 5, size = 14, showNumber = false }) {
  return (
    <div className="flex items-center gap-1">
      <div className="star-rating">
        {Array(max).fill(0).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-300'}
          />
        ))}
      </div>
      {showNumber && <span className="text-sm font-semibold text-gray-700 ml-1">{rating}</span>}
    </div>
  );
}

export function InteractiveStarRating({ value, onChange, size = 36 }) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => onChange(star)}
          className="transition-transform active:scale-75"
        >
          <Star
            size={size}
            className={star <= value ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-100'}
          />
        </button>
      ))}
    </div>
  );
}
