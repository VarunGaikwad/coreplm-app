// Badge component for status indicators
import React from 'react';
import type { LifecycleStatus, DiffType } from '../../types';
import { getStatusBadgeClass, getStatusBadgeText, getDiffBadgeClass, getDiffBadgeText } from '../../utils/helpers';

interface StatusBadgeProps {
  status: LifecycleStatus;
  className?: string;
}

interface DiffBadgeProps {
  diff: DiffType;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => (
  <span className={`px-gutter-xs rounded-sm font-label text-label-sm ${getStatusBadgeClass(status)} ${className}`}>
    {getStatusBadgeText(status)}
  </span>
);

export const DiffBadge: React.FC<DiffBadgeProps> = ({ diff, className = '' }) => {
  if (diff === 'Unchanged') {
    return <span className={`font-label text-label-sm text-on-surface-variant ${className}`}>Unchanged</span>;
  }
  return (
    <span className={`px-gutter-xs rounded-sm font-label text-label-sm ${getDiffBadgeClass(diff)} ${className}`}>
      {getDiffBadgeText(diff)}
    </span>
  );
};

// Generic badge for other uses
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'lock' | 'primary' | 'secondary';
  className?: string;
}

const variantClasses = {
  default: 'bg-surface-container-high text-on-surface-variant',
  lock: 'bg-status-lock-container text-on-status-lock-container',
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
};

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  className = '' 
}) => (
  <span className={`px-gutter-xs rounded-sm font-label text-label-sm ${variantClasses[variant]} ${className}`}>
    {children}
  </span>
);