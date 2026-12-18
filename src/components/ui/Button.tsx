// Button components
import React from 'react';
import { Icon } from './Icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger' | 'lock' | 'default';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
}

const variantClasses = {
  primary: 'bg-primary text-on-primary hover:bg-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80',
  tertiary: 'bg-tertiary text-on-tertiary hover:bg-tertiary-container',
  ghost: 'bg-transparent hover:bg-surface-container hover:text-on-surface',
  danger: 'bg-error text-on-error hover:bg-error-container',
  lock: 'bg-status-lock-container text-on-status-lock-container hover:bg-status-lock-container/80',
  default: 'bg-transparent text-on-surface hover:bg-surface-container hover:text-on-surface',
};

const sizeClasses = {
  sm: 'px-gutter-sm py-gutter-xs text-label-sm',
  md: 'px-gutter-md py-gutter-xs text-label-lg',
  lg: 'px-gutter-lg py-gutter-sm text-title-md',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    variant = 'primary', 
    size = 'sm', 
    icon, 
    iconPosition = 'left',
    fullWidth = false,
    loading = false,
    className = '',
    disabled,
    ...props 
  }, ref) => {
    const isDisabled = disabled || loading;
    
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-gutter-xs rounded-sm font-label
          transition-colors duration-state-change
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${fullWidth ? 'w-full' : ''}
          ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}
          ${className}
        `}
        disabled={isDisabled}
        {...props}
      >
        {loading && (
          <span className="material-symbols-outlined animate-spin" aria-hidden="true">sync</span>
        )}
        {icon && iconPosition === 'left' && <Icon name={icon} size="sm" />}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <Icon name={icon} size="sm" />}
      </button>
    );
  }
);

Button.displayName = 'Button';

// Icon-only button for toolbar/icon rail
interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string; // for accessibility
  variant?: 'default' | 'active' | 'ghost' | 'danger' | 'primary' | 'secondary';
  size?: 'sm' | 'md';
  vertical?: boolean; // for icon rail layout
}

const iconButtonVariants = {
  default: 'text-on-surface hover:bg-surface-container hover:text-on-surface',
  active: 'bg-secondary text-on-secondary',
  ghost: 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
  danger: 'text-on-surface-variant hover:bg-status-obsolete-container hover:text-status-obsolete',
  primary: 'bg-primary text-on-primary hover:bg-primary-container',
  secondary: 'bg-secondary text-on-secondary hover:bg-secondary-container',
};

const iconButtonSizes = {
  sm: 'w-10 h-10 p-0',
  md: 'w-14 h-14 p-0',
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ 
    icon, 
    label, 
    variant = 'default', 
    size = 'md', 
    vertical = false,
    className = '',
    disabled,
    children,
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center rounded-sm font-label transition-colors duration-state-change
          ${iconButtonVariants[variant]}
          ${iconButtonSizes[size]}
          ${vertical ? 'flex-col gap-gutter-xs' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${className}
        `}
        disabled={disabled}
        aria-label={label}
        {...props}
      >
        <Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} />
        {vertical && children && <span className="font-label text-label-sm">{children}</span>}
        {!vertical && children && <span className="ml-gutter-xs">{children}</span>}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

// Button with icon (for toolbar actions)
export const ToolbarButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ icon, iconPosition = 'left', className = '', ...props }, ref) => (
    <Button ref={ref} icon={icon} iconPosition={iconPosition} size="sm" className={className} {...props} />
  )
);

ToolbarButton.displayName = 'ToolbarButton';