import React from 'react';

const Card = ({
  children,
  variant = 'default',
  size = 'base',
  interactive = false,
  elevated = false,
  className = '',
  onClick,
  ...props
}) => {
  const baseClasses = 'card';
  const variantClasses = {
    default: '',
    elevated: 'card-elevated'
  };
  
  const sizeClasses = {
    sm: 'card-sm',
    base: '',
    lg: 'card-lg'
  };

  const interactiveClasses = interactive ? 'card-interactive' : '';
  const elevatedClasses = elevated ? 'card-elevated' : '';

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    interactiveClasses,
    elevatedClasses,
    className
  ].filter(Boolean).join(' ');

  const CardComponent = onClick ? 'button' : 'div';

  return (
    <CardComponent
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </CardComponent>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`card-header ${className}`} {...props}>
    {children}
  </div>
);

const CardBody = ({ children, className = '', ...props }) => (
  <div className={`card-body ${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`card-footer ${className}`} {...props}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;

