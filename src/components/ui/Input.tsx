// Input components
import React from 'react';
import { Icon } from './Icon';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    label, 
    error, 
    helperText, 
    icon, 
    iconPosition = 'left',
    className = '',
    id,
    ...props 
  }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    
    return (
      <label className="flex flex-col gap-1">
        {label && <span className="font-label text-label-sm text-light-on-surface">{label}</span>}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-gutter-sm top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
              <Icon name={icon} size="sm" />
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`
              w-full px-gutter-sm py-1.5 rounded-sm border font-body text-body-sm
              bg-light-surface border-light-outline-variant text-light-on-surface
              placeholder:text-light-on-surface-variant
              focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none
              transition-colors duration-state-change
              ${icon && iconPosition === 'left' ? 'pl-8' : ''}
              ${icon && iconPosition === 'right' ? 'pr-8' : ''}
              ${error ? 'border-light-error focus:border-light-error focus:ring-light-error' : ''}
              ${className}
            `}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={[
              error && errorId,
              helperText && helperId
            ].filter(Boolean).join(' ') || undefined}
            {...props}
          />
          {icon && iconPosition === 'right' && (
            <div className="absolute right-gutter-sm top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
              <Icon name={icon} size="sm" />
            </div>
          )}
        </div>
        {error && (
          <p id={errorId} className="font-body text-body-sm text-light-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="font-body text-body-sm text-light-on-surface-variant">
            {helperText}
          </p>
        )}
      </label>
    );
  }
);

Input.displayName = 'Input';

// Select component
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: Array<{ value: string; label: string }>;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helperText, options, className = '', id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;
    
    return (
      <label className="flex flex-col gap-1">
        {label && <span className="font-label text-label-sm text-light-on-surface">{label}</span>}
        <select
          ref={ref}
          id={selectId}
          className={`
            w-full px-gutter-sm py-1.5 rounded-sm border font-mono text-mono-sm
            bg-light-surface-container-low border-light-outline-variant text-light-on-surface
            focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none
            transition-colors duration-state-change
            ${error ? 'border-light-error focus:border-light-error focus:ring-light-error' : ''}
            ${className}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={[
            error && errorId,
            helperText && helperId
          ].filter(Boolean).join(' ') || undefined}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value} className="text-on-surface bg-surface">
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={errorId} className="font-body text-body-sm text-light-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="font-body text-body-sm text-light-on-surface-variant">
            {helperText}
          </p>
        )}
      </label>
    );
  }
);

Select.displayName = 'Select';

// Textarea component
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;
    
    return (
      <label className="flex flex-col gap-1">
        {label && <span className="font-label text-label-sm text-light-on-surface">{label}</span>}
        <textarea
          ref={ref}
          id={textareaId}
          className={`
            w-full px-gutter-sm py-1.5 rounded-sm border font-body text-body-sm
            bg-light-surface border-light-outline-variant text-light-on-surface
            placeholder:text-light-on-surface-variant
            focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none
            transition-colors duration-state-change
            resize-y min-h-[80px]
            ${error ? 'border-light-error focus:border-light-error focus:ring-light-error' : ''}
            ${className}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={[
            error && errorId,
            helperText && helperId
          ].filter(Boolean).join(' ') || undefined}
          {...props}
        />
        {error && (
          <p id={errorId} className="font-body text-body-sm text-light-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="font-body text-body-sm text-light-on-surface-variant">
            {helperText}
          </p>
        )}
      </label>
    );
  }
);

Textarea.displayName = 'Textarea';