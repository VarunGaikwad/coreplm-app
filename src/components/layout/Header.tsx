// Header component - Teamcenter Active Workspace style (48px)
import React from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string[];
  onSearch?: (value: string) => void;
  searchPlaceholder?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  breadcrumb = ['Engineering', title],
  onSearch,
  searchPlaceholder = 'Filter BOM part ID or name...',
}) => {
  return (
    <header className="h-12 shrink-0 bg-tc-header text-on-sidebar-dark px-3 flex items-center justify-between gap-4 border-b border-white/10">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-7 h-7 bg-tc-green text-on-sidebar-dark rounded-sm flex items-center justify-center font-headline text-body-sm font-bold tracking-tight border border-white/20 shrink-0">
          <span>Tc</span>
        </span>
        <span className="text-white/40 text-body-sm">/</span>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-body-sm text-white/80 truncate">
          {breadcrumb.map((crumb, i) => (
            <React.Fragment key={crumb}>
              <span className="truncate">{crumb}</span>
              {i < breadcrumb.length - 1 && (
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              )}
            </React.Fragment>
          ))}
          {breadcrumb.length === 0 && (
            <>
              <span className="truncate">{title}</span>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative flex items-center w-64">
          <input
            id="tc-search-input"
            type="search"
            onChange={(e) => onSearch?.(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full h-8 pl-3 pr-8 rounded-sm bg-light-surface border border-white/20 text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-sm focus:border-white/50 focus:ring-2 focus:ring-white/40 focus:outline-none"
            aria-label="Search BOM parts"
          />
          <span className="absolute right-2 text-light-on-surface-variant pointer-events-none" aria-hidden="true">
            <span className="material-symbols-outlined text-[18px]">search</span>
          </span>
        </div>
        {subtitle && (
          <span className="hidden lg:inline-block pl-2 text-title-md font-bold tracking-widest text-on-sidebar-dark uppercase">{subtitle}</span>
        )}
      </div>
    </header>
  );
};