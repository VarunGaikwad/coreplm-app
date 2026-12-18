// CorePLM Type Definitions

export type LifecycleStatus = 'Working' | 'Released' | 'Obsolete';
export type DiffType = 'Unchanged' | 'Added' | 'Changed' | 'Removed';
export type CopyMode = 'copy' | 'empty';

export interface BOMRow {
  id: string;
  parent: string | null;
  level: number;
  find: string;
  partId: string;
  name: string;
  rev: string;
  status: LifecycleStatus;
  qty: string;
  hasChildren: boolean;
  expanded: boolean;
}

export interface CatalogItem {
  id: string;
  name: string;
  type: string;
  rev: string;
  status: LifecycleStatus;
  ver: string;
  checkout: string;
  owner: string;
  modified: string;
  created: string;
  desc: string;
}

export interface LockRow {
  id: string;
  name: string;
  rev: string;
  status: LifecycleStatus;
  ver: number;
  holder: string;
  locked: boolean;
  own: boolean;
}

export interface DiffRow {
  diff: DiffType;
  find: string;
  partId: string;
  name: string;
  qtyA: string;
  qtyB: string;
  status: LifecycleStatus;
}

export interface RevisionEntry {
  rev: string;
  status: LifecycleStatus;
  source: string;
}

export interface WhereUsedEntry {
  parentAssembly: string;
  rev: string;
  qty: string;
}

export interface AppState {
  // BOM Workspace
  bomRows: BOMRow[];
  selectedRowId: string;
  checkedOut: boolean;
  lockVer: number;
  revCounter: number;
  revRule: string;

  // Item Catalog
  catalogItems: CatalogItem[];
  catalogSelId: string;
  catalogFilter: string;
  catalogSearch: string;

  // BOM Compare
  diffRows: DiffRow[];
  diffFilter: 'all' | 'diff';

  // Locks
  lockRows: LockRow[];

  // Modals
  showItemModal: boolean;
  itemModalMode: 'create' | 'edit' | 'add-child';
  showReviseModal: boolean;
  showConflictModal: boolean;
  conflictMessage: string;
}

export type TabName = 'overview' | 'revisions' | 'whereused' | 'locks';

// Event types for component communication
export interface BOMRowClickEvent {
  rowId: string;
  row: BOMRow;
}

export interface CatalogRowClickEvent {
  itemId: string;
  item: CatalogItem;
}

export interface LockActionEvent {
  action: 'checkin' | 'checkout';
  rowIndex: number;
}