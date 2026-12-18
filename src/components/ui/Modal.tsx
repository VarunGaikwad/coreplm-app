// Modal components
import React, { useEffect, useRef } from 'react';
import { Icon } from './Icon';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

const sizeClasses = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[90vw]',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      dialog.showModal();
      const focusable = dialog.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    } else {
      dialog.close();
      previousActiveElement.current?.focus();
    }

    return () => dialog.close();
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && closeOnEscape) {
      onClose();
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className={`
        w-full ${sizeClasses[size]} rounded-md border border-light-outline-variant bg-light-surface p-0 shadow-lg
        backdrop:bg-sidebar-dark/40
      `}
      onKeyDown={handleKeyDown}
      onClick={handleOverlayClick}
    >
      <header className="flex items-center justify-between px-gutter-lg py-gutter-sm bg-sidebar-dark text-on-sidebar-dark border-b border-light-outline-variant">
        <h2 className="font-headline text-title-md">{title}</h2>
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-sm flex items-center justify-center hover:bg-dark-surface transition-colors duration-state-change"
            aria-label="Close"
          >
            <Icon name="close" size="sm" />
          </button>
        )}
      </header>
      <div className="p-gutter-lg">{children}</div>
    </dialog>
  );
};

// Alert Modal for critical messages
interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: React.ReactNode;
  variant?: 'error' | 'warning' | 'info';
  confirmLabel?: string;
  onConfirm?: () => void;
  cancelLabel?: string;
  showCancel?: boolean;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  variant = 'error',
  confirmLabel = 'OK',
  onConfirm,
  cancelLabel = 'Cancel',
  showCancel = false,
}) => {
  const variantStyles = {
    error: 'bg-light-error text-light-on-error border-b border-light-outline-variant',
    warning: 'bg-status-lock-container text-on-status-lock-container border-b border-light-outline-variant',
    info: 'bg-light-primary text-light-on-primary border-b border-light-outline-variant',
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md backdrop:bg-sidebar-dark/40"
      onClick={onClose}
      role="alertdialog"
      aria-labelledby="alert-title"
      aria-modal="true"
    >
      <div 
        className="w-full max-w-md rounded-md border border-light-outline-variant bg-light-surface shadow-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <header className={`flex items-center justify-between px-gutter-lg py-gutter-sm ${variantStyles[variant]}`}>
          <h2 id="alert-title" className="font-headline text-title-md">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-sm flex items-center justify-center hover:bg-light-surface/40 transition-colors duration-state-change"
            aria-label="Close"
          >
            <Icon name="close" size="sm" />
          </button>
        </header>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-sm text-light-on-surface">{message}</p>
          <footer className="flex justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            {showCancel && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                {cancelLabel}
              </Button>
            )}
            <Button 
              variant={variant === 'error' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => { onConfirm?.(); onClose(); }}
            >
              {confirmLabel}
            </Button>
          </footer>
        </div>
      </div>
    </div>
  );
};

// Form Modal with form handling
interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
  submitLabel?: string;
  cancelLabel?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const FormModal: React.FC<FormModalProps> = ({
  isOpen,
  onClose,
  title,
  onSubmit,
  children,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  size = 'md',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size={size}>
      <form onSubmit={onSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
        {children}
        <footer className="flex justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant="primary" size="sm" type="submit">
            {submitLabel}
          </Button>
        </footer>
      </form>
    </Modal>
  );
};