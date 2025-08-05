import React from 'react';

const SkeletonLoader = ({ 
  variant = 'text',
  width = '100%',
  height,
  className = '',
  ...props 
}) => {
  const variantClasses = {
    text: 'skeleton skeleton-text',
    title: 'skeleton skeleton-title',
    avatar: 'skeleton skeleton-avatar',
    custom: 'skeleton'
  };

  const classes = [
    variantClasses[variant],
    className
  ].filter(Boolean).join(' ');

  const style = {
    width,
    ...(height && { height }),
    ...props.style
  };

  return (
    <div 
      className={classes}
      style={style}
      aria-label="Loading content"
      {...props}
    />
  );
};

// Skeleton Card Component
const SkeletonCard = ({ className = '', ...props }) => (
  <div className={`card ${className}`} {...props}>
    <SkeletonLoader variant="title" width="60%" />
    <SkeletonLoader variant="text" />
    <SkeletonLoader variant="text" width="80%" />
    <SkeletonLoader variant="text" width="40%" />
  </div>
);

// Skeleton List Component
const SkeletonList = ({ items = 3, className = '', ...props }) => (
  <div className={className} {...props}>
    {Array.from({ length: items }).map((_, index) => (
      <div key={index} className="flex items-center gap-4 mb-4">
        <SkeletonLoader variant="avatar" />
        <div className="flex-1">
          <SkeletonLoader variant="title" width="40%" />
          <SkeletonLoader variant="text" width="60%" />
        </div>
      </div>
    ))}
  </div>
);

SkeletonLoader.Card = SkeletonCard;
SkeletonLoader.List = SkeletonList;

export default SkeletonLoader;

