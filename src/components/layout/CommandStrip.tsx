// Horizontal Command Bar (for top-bottom layout) and Vertical Command Strip
import React from 'react';
import { Icon, Button } from '../ui';

interface CommandItem {
  icon: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'default' | 'ghost' | 'danger' | 'primary' | 'secondary';
  href?: string;
  title?: string;
}

// Vertical Command Strip (right rail)
interface CommandStripProps {
  items: readonly CommandItem[];
  className?: string;
}

export const CommandStrip: React.FC<CommandStripProps> = ({ 
  items, 
  className = '' 
}) => {
  return (
    <aside aria-label="Object commands" className={`w-16 shrink-0 bg-surface-container-low border-l border-outline-variant flex flex-col items-center py-gutter-sm gap-gutter-xs ${className}`}>
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={item.onClick}
          disabled={item.disabled}
          title={item.title}
          className={`
            w-full flex flex-col items-center justify-center py-1.5 px-1 rounded-sm transition-colors duration-state-change
            ${item.disabled ? 'opacity-40 cursor-not-allowed' : ''}
            ${item.variant === 'primary' ? 'bg-primary text-on-primary hover:bg-primary-container' : ''}
            ${item.variant === 'secondary' ? 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80' : ''}
            ${item.variant === 'danger' ? 'text-on-surface-variant opacity-40 cursor-not-allowed' : ''}
            ${item.variant === 'ghost' ? 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface' : ''}
            ${!item.variant ? 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface' : ''}
          `}
        >
          <Icon name={item.icon} size="sm" className={item.variant === 'primary' ? 'text-on-primary' : item.variant === 'secondary' ? 'text-on-secondary-container' : ''} />
          <span className="text-[10px] leading-tight mt-0 font-label">{item.label}</span>
        </button>
      ))}
    </aside>
  );
};

// Horizontal command bar (for object title/context bar)
interface HorizontalCommandBarProps {
  leftItems?: readonly CommandItem[];
  rightItems?: readonly CommandItem[];
  className?: string;
}

export const HorizontalCommandBar: React.FC<HorizontalCommandBarProps> = ({ 
  leftItems = [], 
  rightItems = [], 
  className = '' 
}) => {
  return (
    <aside aria-label="Object commands" className={`bg-surface-container-low border-b border-outline-variant px-gutter-md py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md ${className}`}>
      <div className="flex items-center gap-gutter-sm">
        {leftItems.map((item) => (
          <Button
            key={item.label}
            variant={item.variant === 'primary' ? 'primary' : item.variant === 'secondary' ? 'secondary' : item.variant === 'ghost' ? 'ghost' : 'default'}
            size="sm"
            icon={item.icon}
            onClick={item.onClick}
            disabled={item.disabled}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <div className="flex items-center gap-gutter-sm">
        {rightItems.map((item) => (
          <Button
            key={item.label}
            variant={item.variant === 'primary' ? 'primary' : item.variant === 'secondary' ? 'secondary' : item.variant === 'ghost' ? 'ghost' : 'default'}
            size="sm"
            icon={item.icon}
            onClick={item.onClick}
            disabled={item.disabled}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </aside>
  );
}

// Object Title Bar - matches reference exactly
interface ObjectTitleBarProps {
  title: string;
  revision?: string;
  lifecycle?: string;
  lockVersion?: string;
  onRevisionChange?: (value: string) => void;
  revisionOptions?: Array<{ value: string; label: string }>;
  rightCommands?: readonly CommandItem[];
}

export const ObjectTitleBar: React.FC<ObjectTitleBarProps> = ({
  title,
  revision,
  lifecycle,
  lockVersion,
  onRevisionChange,
  revisionOptions,
  rightCommands = [],
}) => {
  return (
    <div className="bg-light-surface border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <h1 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
          {title}
        </h1>
        {revision && revisionOptions && (
          <select
            id="tc-rev-rule"
            aria-label="Revision rule"
            value={revision}
            onChange={(e) => onRevisionChange?.(e.target.value)}
            className="px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm text-light-on-surface focus:outline-none focus-visible:ring-1 focus-visible:ring-light-primary"
          >
            {revisionOptions.map(opt => (
              <option key={opt.value} value={opt.value} className="text-on-surface bg-surface">
                {opt.label}
              </option>
            ))}
          </select>
        )}
        {lifecycle && (
          <span id="tc-header-status" className="px-gutter-xs py-0.5 rounded-sm bg-status-working-container text-on-status-working-container font-label text-label-sm">
            {lifecycle}
          </span>
        )}
        {lockVersion && (
          <span id="tc-header-lock" className="px-gutter-xs py-0.5 rounded-sm bg-status-lock-container text-on-status-lock-container font-mono text-mono-sm">
            {lockVersion}
          </span>
        )}
      </div>
      <div className="flex items-center gap-gutter-xs">
        {rightCommands.map((item) => (
          <Button
            key={item.label}
            variant={item.variant === 'primary' ? 'primary' : item.variant === 'secondary' ? 'secondary' : item.variant === 'ghost' ? 'ghost' : 'default'}
            size="sm"
            icon={item.icon}
            onClick={item.onClick}
            disabled={item.disabled}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </div>
  );
};