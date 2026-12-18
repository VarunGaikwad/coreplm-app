// Item Inspector component for Catalog view
import React from 'react';
import type { CatalogItem } from '../../types';
import { StatusBadge, Button } from '../ui';

interface ItemInspectorProps {
  item: CatalogItem | null;
  onOpenBOM: () => void;
}

export const ItemInspector: React.FC<ItemInspectorProps> = ({
  item,
  onOpenBOM,
}) => {
  if (!item) return null;

  return (
    <section aria-label="Selected Item Properties" className="w-[420px] shrink-0 bg-surface flex flex-col">
      <div className="px-gutter-lg py-gutter-sm border-b border-outline-variant flex items-center justify-between bg-surface">
        <span className="font-label text-label-lg text-secondary border-b-2 border-secondary pb-gutter-xs">
          Item Properties
        </span>
        <Button variant="ghost" size="sm" onClick={onOpenBOM} icon="account_tree" iconPosition="right">
          Open BOM Structure
        </Button>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-primary">{item.id}</span>
            <h2 className="font-headline text-headline-md text-on-surface">{item.name}</h2>
          </div>
          <StatusBadge status={item.status} />
        </div>

        <dl className="grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm text-body-sm">
          <div className="flex flex-col gap-gutter-xs">
            <dt className="text-on-surface-variant">Active Revision</dt>
            <dd className="font-mono text-mono-sm text-on-surface">{item.rev}</dd>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <dt className="text-on-surface-variant">Lock Version</dt>
            <dd className="font-mono text-mono-sm text-on-surface">{item.ver}</dd>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <dt className="text-on-surface-variant">Owner</dt>
            <dd className="text-on-surface">{item.owner}</dd>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <dt className="text-on-surface-variant">Checkout</dt>
            <dd className="text-on-surface">{item.checkout}</dd>
          </div>
        </dl>

        <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">Description</span>
          <p className="font-body text-body-sm text-on-surface-variant">{item.desc}</p>
        </div>

        <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">Where Used</span>
          <ul className="flex flex-col gap-gutter-xs font-mono text-mono-sm text-on-surface">
            <li className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-low border border-outline-variant flex items-center justify-between">
              <span className="text-primary">DRV-9000 · Rev A</span>
              <span className="font-body text-body-sm text-on-surface-variant">Qty 1.00</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};