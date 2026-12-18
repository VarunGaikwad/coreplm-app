// Home gateway dashboard - Teamcenter Active Workspace style
import React from 'react';
import { Header, IconRail, CommandStrip } from '../components';
import { initialCatalogItems, initialLockRows } from '../data/initialData';
import { StatusBadge } from '../components/ui';
import { useNavigation } from '../context/NavigationContext';

interface StatCard {
  label: string;
  value: string | number;
  sub?: string;
  icon: string;
  variant: 'primary' | 'secondary' | 'tertiary' | 'lock' | 'danger';
}

export const HomeView: React.FC = () => {
  const { navigate } = useNavigation();

  const workingCount = initialCatalogItems.filter(i => i.status === 'Working').length;
  const releasedCount = initialCatalogItems.filter(i => i.status === 'Released').length;
  const obsoleteCount = initialCatalogItems.filter(i => i.status === 'Obsolete').length;
  const lockedCount = initialLockRows.filter(l => l.locked).length;

  const statCards: StatCard[] = [
    { label: 'Total Items', value: initialCatalogItems.length, sub: 'Engineering objects', icon: 'folder_open', variant: 'primary' },
    { label: 'Working', value: workingCount, sub: 'In development', icon: 'edit_square', variant: 'secondary' },
    { label: 'Released', value: releasedCount, sub: 'Production baseline', icon: 'verified', variant: 'tertiary' },
    { label: 'Obsolete', value: obsoleteCount, sub: 'Superseded', icon: 'block', variant: 'danger' },
    { label: 'Active Checkouts', value: lockedCount, sub: 'Optimistic locks held', icon: 'lock', variant: 'lock' },
  ];

  const quickActions = [
    { icon: 'account_tree', label: 'Open BOM', view: 'bom' as const, hint: 'Multi-level BOM workspace' },
    { icon: 'folder_open', label: 'Item Catalog', view: 'catalog' as const, hint: 'Search & manage items' },
    { icon: 'compare_arrows', label: 'BOM Compare', view: 'compare' as const, hint: 'Diff revisions' },
    { icon: 'lock', label: 'Locks & Lifecycle', view: 'locks' as const, hint: 'Checkouts & versions' },
    { icon: 'add_box', label: 'Create Item', view: 'catalog' as const, hint: 'New engineering item' },
    { icon: 'content_copy', label: 'Revise & Copy', view: 'bom' as const, hint: 'New revision from BOM' },
  ] as const;

  const handleAction = (view: 'bom' | 'catalog' | 'compare' | 'locks') => {
    navigate(view);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header title="CorePLM Home" subtitle="COREPLM" breadcrumb={['Home']} searchPlaceholder="Search items, BOMs, documents..." />

      <div className="flex-1 flex min-h-0">
        <IconRail
          items={[
            { icon: 'home', label: 'Home', view: 'home' as const },
            { icon: 'folder_open', label: 'Catalog', view: 'catalog' as const },
            { icon: 'account_tree', label: 'BOM', view: 'bom' as const },
            { icon: 'compare_arrows', label: 'Compare', view: 'compare' as const },
            { icon: 'lock', label: 'Locks', view: 'locks' as const, badge: String(lockedCount) },
            { icon: 'add_box', label: 'Create', view: 'catalog' as const },
            { icon: 'content_copy', label: 'Revise', view: 'bom' as const },
          ]}
          bottomItems={[
            { icon: 'notifications', label: 'Alerts', view: 'locks' as const },
          ]}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="bg-light-surface border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                CorePLM Workspace
              </h1>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-light-surface-container border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant">
                PLM Gateway
              </span>
            </div>
            <CommandStrip
              items={[
                { icon: 'add_box', label: 'New Item', onClick: () => handleAction('catalog'), variant: 'primary' as const },
                { icon: 'account_tree', label: 'BOM', onClick: () => handleAction('bom'), variant: 'secondary' as const },
              ]}
            />
          </div>

          <div className="flex-1 overflow-y-auto p-gutter-lg">
            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg mb-gutter-lg">
              {statCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-sm border border-light-outline-variant bg-light-surface p-gutter-md flex flex-col hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-state-change"
                >
                  <div className="flex items-center justify-between mb-gutter-md">
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-headline text-body-sm shrink-0 ${
                      card.variant === 'primary' ? 'bg-light-primary text-light-on-primary' :
                      card.variant === 'secondary' ? 'bg-light-secondary-container text-on-secondary-container' :
                      card.variant === 'tertiary' ? 'bg-light-tertiary-container text-on-tertiary-container' :
                      card.variant === 'lock' ? 'bg-status-lock-container text-on-status-lock-container' :
                      'bg-light-error text-light-on-error'
                    }`}>
                      <span className="material-symbols-outlined text-[16px]">{card.icon}</span>
                    </div>
                    <span className={`text-on-surface-variant text-body-sm ${card.variant === 'primary' ? 'text-light-primary' : ''}`}>{card.sub}</span>
                  </div>
                  <div className="font-headline text-headline-lg text-light-on-surface font-mono tabular-nums">{card.value}</div>
                  <span className="font-label text-label-sm text-light-on-surface-variant mt-gutter-xs">{card.label}</span>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <div className="flex flex-col gap-gutter-sm mb-gutter-lg">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">Quick Actions</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-sm">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    onClick={() => handleAction(action.view)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface p-gutter-md flex flex-col items-start gap-gutter-xs hover:bg-light-surface-container hover:border-light-primary transition-colors duration-state-change"
                  >
                    <div className="w-8 h-8 rounded-sm flex items-center justify-center bg-light-surface-container-low text-light-primary shrink-0">
                      <span className="material-symbols-outlined text-[18px]">{action.icon}</span>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface">{action.label}</span>
                    <span className="text-body-sm text-light-on-surface-variant">{action.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent items */}
            <div className="border border-light-outline-variant rounded-sm overflow-hidden">
              <div className="px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Recent Items</span>
                <span className="font-mono text-mono-sm text-light-primary">{initialCatalogItems.length} objects</span>
              </div>
              <div className="divide-y divide-light-outline-variant">
                {initialCatalogItems.map((item) => (
                  <div
                    key={item.id}
                    className="px-gutter-md py-gutter-sm flex items-center justify-between hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change"
                    onClick={() => navigate('catalog')}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span className="material-symbols-outlined text-[16px] text-light-secondary shrink-0">
                        {item.type === 'Assembly' ? 'deployed_code' : item.type === 'Electrical' ? 'electric_bolt' : 'hardware'}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-sm text-light-primary truncate">{item.id}</span>
                        <span className="font-body text-body-sm text-light-on-surface truncate">{item.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-gutter-sm shrink-0">
                      <StatusBadge status={item.status} />
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">{item.ver}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
