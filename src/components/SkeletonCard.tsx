import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const SkeletonCard: React.FC = () => {
  return (
    <div className="character-card skeleton">
      <div className="image-container">
        <Skeleton height="100%" containerClassName="skeleton-image-container" />
      </div>
      <div className="character-details">
        <Skeleton height={24} width="80%" style={{ marginBottom: '0.5rem' }} />
        <Skeleton height={16} width="40%" style={{ marginBottom: '1.5rem' }} />
        <div className="location">
          <Skeleton height={12} width="30%" style={{ marginBottom: '0.25rem' }} />
          <Skeleton height={16} width="60%" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
