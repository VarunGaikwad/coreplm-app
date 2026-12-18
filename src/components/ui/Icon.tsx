// Icon component using Material Symbols
import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  ariaLabel?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'text-body-sm',
  md: 'text-title-md',
  lg: 'text-headline-md',
  xl: 'text-headline-lg',
};

export const Icon: React.FC<IconProps> = ({ 
  name, 
  className = '', 
  ariaLabel, 
  size = 'md' 
}) => (
  <span 
    className={`material-symbols-outlined ${sizeClasses[size]} ${className}`}
    aria-hidden={!ariaLabel}
    aria-label={ariaLabel}
  >
    {name}
  </span>
);