// Helper functions for CorePLM

import type { BOMRow, LifecycleStatus, DiffType } from '../types';

export function getStatusBadgeClass(status: LifecycleStatus): string {
  switch (status) {
    case 'Working':
      return 'bg-status-working-container text-on-status-working-container';
    case 'Released':
      return 'bg-status-released-container text-on-status-released-container';
    case 'Obsolete':
      return 'bg-status-obsolete-container text-on-status-obsolete-container';
  }
}

export function getStatusBadgeText(status: LifecycleStatus): string {
  return status;
}

export function getDiffBadgeClass(diff: DiffType): string {
  switch (diff) {
    case 'Added':
      return 'bg-status-released-container text-on-status-released-container';
    case 'Changed':
      return 'bg-status-lock-container text-on-status-lock-container';
    case 'Removed':
      return 'bg-status-obsolete-container text-on-status-obsolete-container';
    default:
      return 'text-on-surface-variant';
  }
}

export function getDiffBadgeText(diff: DiffType): string {
  switch (diff) {
    case 'Added':
      return 'Added';
    case 'Changed':
      return 'Qty Changed';
    case 'Removed':
      return 'Removed';
    default:
      return 'Unchanged';
  }
}

export function isRowVisible(row: BOMRow, allRows: BOMRow[]): boolean {
  if (!row.parent) return true;
  const parent = allRows.find(r => r.id === row.parent);
  return parent ? parent.expanded && isRowVisible(parent, allRows) : false;
}

export function getVisibleRows(rows: BOMRow[], searchQuery: string = ''): BOMRow[] {
  const query = searchQuery.trim().toLowerCase();
  return rows.filter(row => 
    isRowVisible(row, rows) && 
    (!query || row.partId.toLowerCase().includes(query) || row.name.toLowerCase().includes(query))
  );
}

export function generateFindNumber(index: number): string {
  return String((index + 1) * 10).padStart(4, '0');
}

export function getNextRevisionLetter(counter: number): string {
  return String.fromCharCode(65 + counter); // A=65, B=66, C=67...
}

export function createNewBOMRow(
  parentId: string,
  partId: string,
  name: string,
  allRows: BOMRow[]
): BOMRow {
  const parent = allRows.find(r => r.id === parentId);
  const level = parent ? parent.level + 1 : 0;
  const nextFind = generateFindNumber(allRows.length);
  
  return {
    id: `r${Date.now()}`,
    parent: parentId,
    level,
    find: nextFind,
    partId: partId.toUpperCase(),
    name,
    rev: 'Rev A',
    status: 'Working',
    qty: '1.00',
    hasChildren: false,
    expanded: false,
  };
}

export function getDescendantIds(rowId: string, rows: BOMRow[]): Set<string> {
  const toRemove = new Set<string>([rowId]);
  let added = true;
  
  while (added) {
    added = false;
    rows.forEach(row => {
      if (row.parent && toRemove.has(row.parent) && !toRemove.has(row.id)) {
        toRemove.add(row.id);
        added = true;
      }
    });
  }
  
  return toRemove;
}

export function removeRowsByIds(rows: BOMRow[], idsToRemove: Set<string>): BOMRow[] {
  return rows.filter(row => !idsToRemove.has(row.id));
}