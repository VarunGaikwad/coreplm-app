// Icon Rail component - Teamcenter AW style (68px, icon above label)
import React from 'react';
import { useNavigation } from '../../context/NavigationContext';

interface RailItem {
  icon: string;
  label: string;
  view: 'home' | 'detail' | 'bom' | 'catalog' | 'compare' | 'locks';
  badge?: string;
}

interface IconRailProps {
  items: readonly RailItem[];
  bottomItems?: readonly RailItem[];
  userInitials?: string;
  userName?: string;
}

export const IconRail: React.FC<IconRailProps> = ({
  items,
  bottomItems,
  userInitials = 'AM',
  userName = 'Aarav Mehta',
}) => {
  const { currentView, navigate } = useNavigation();

  const handleNavClick = (view: 'home' | 'detail' | 'bom' | 'catalog' | 'compare' | 'locks') => {
    navigate(view);
  };

  return (
    <aside
      id="left-nav-rail"
      aria-label="Workspace navigation"
      className="w-[68px] shrink-0 bg-sidebar-dark text-on-sidebar-dark border-r border-white/10 flex flex-col justify-between py-1 select-none"
    >
      <nav className="flex flex-col gap-0.5 px-1">
        {items.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-sm transition-colors relative ${
                isActive
                  ? 'bg-tc-tile-hover border-l-2 border-white text-on-sidebar-dark'
                  : 'text-white/70 hover:bg-tc-tile-hover hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{item.icon}</span>
              <span className={`text-label-sm leading-tight mt-0.5 ${isActive ? 'font-medium' : ''}`} data-design-text-token="label-sm">
                {item.label}
              </span>
              {item.badge && (
                <span className="absolute top-0.5 right-0.5 px-1 min-w-[16px] h-[16px] rounded-full bg-light-secondary text-white text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-1 px-1 pt-2 border-t border-white/10">
        {bottomItems?.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`w-full flex flex-col items-center justify-center py-1 px-1 rounded-sm transition-colors ${
                isActive
                  ? 'bg-tc-tile-hover border-l-2 border-white text-on-sidebar-dark'
                  : 'text-white/70 hover:bg-tc-tile-hover hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{item.icon}</span>
              <span className="text-label-sm leading-tight mt-0" data-design-text-token="label-sm">
                {item.label}
              </span>
            </button>
          );
        })}
        <div className="w-8 h-8 rounded-full bg-light-surface text-light-primary font-headline font-bold text-label-sm flex items-center justify-center mt-1" title={userName}>
          {userInitials}
        </div>
      </div>
    </aside>
  );
};