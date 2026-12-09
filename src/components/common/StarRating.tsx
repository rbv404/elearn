import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  lightText?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  reviewCount,
  size = 15,
  lightText = false,
}) => {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars${reviewCount !== undefined ? ` from ${reviewCount.toLocaleString()} reviews` : ''}`}
    >
      <span
        style={{
          fontWeight: 800,
          fontSize: '0.88rem',
          color: lightText ? '#f3ca8c' : 'var(--brand-gold)',
        }}
      >
        {rating.toFixed(1)}
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '1px' }} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = rounded >= index;
          const half = !filled && rounded >= index - 0.5;
          return (
            <Star
              key={index}
              size={size}
              fill={filled || half ? (lightText ? '#f3ca8c' : 'var(--brand-star)') : 'none'}
              stroke={lightText ? '#f3ca8c' : 'var(--brand-star)'}
              style={{ opacity: half ? 0.65 : 1 }}
            />
          );
        })}
      </span>
      {reviewCount !== undefined && (
        <span
          style={{
            fontSize: '0.8rem',
            color: lightText ? '#d1d7dc' : 'var(--text-muted)',
          }}
        >
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
};
