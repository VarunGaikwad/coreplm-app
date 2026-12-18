// Item Catalog component
import React, { useCallback, useMemo } from 'react';
import type { CatalogItem } from '../../types';
import { 
  Table, TableHead, TableBody, TableRow, TableHeader, TableCell,
  Button, StatusBadge, Input, Icon
} from '../ui';
import { getVisibleRows } from '../../utils/helpers';

type FilterType = 'All' | 'Working' | 'Released' | 'Obsolete';

interface ItemCatalogProps {
  items: CatalogItem[];
  selectedId: string;
  onSelect: (itemId: string) => void;
  onEdit: (itemId: string) => void;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreate: () => void;
}

const filterOptions: FilterType[] = ['All', 'Working', 'Released', 'Obsolete'];

export const ItemCatalog: React.FC<ItemCatalogProps> = ({
  items,
  selectedId,
  onSelect,
  onEdit,
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  onCreate,
}) => {
  const filteredItems = useMemo(
    () => getVisibleRows(
      items.map(item => ({ 
        ...item, 
        id: item.id, 
        parent: null, 
        level: 0, 
        find: '', 
        partId: item.id, 
        name: item.name, 
        rev: item.rev, 
        status: item.status, 
        qty: '', 
        hasChildren: false, 
        expanded: false 
      })),
      searchQuery
    ).filter(item => filter === 'All' || item.status === filter)
    .map(item => items.find(i => i.id === item.partId)!)
    .filter(Boolean),
    [items, filter, searchQuery]
  );

  const handleRowClick = useCallback((itemId: string) => {
    onSelect(itemId);
  }, [onSelect]);

  return (
    <section aria-label="Item Catalog Table" className="flex-1 min-w-0 bg-surface border-r border-outline-variant flex flex-col">
      {/* Filter Toolbar */}
      <div className="px-gutter-md py-gutter-sm bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Lifecycle filters">
          {filterOptions.map(f => (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              className={`
                px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm transition-colors duration-state-change
                min-w-[72px] text-center
                ${filter === f 
                  ? 'bg-secondary text-on-secondary' 
                  : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                }
              `}
            >
              {f}
            </button>
          ))}
        </div>
        <Button icon="add" onClick={onCreate} variant="primary" size="sm">
          Create Item
        </Button>
      </div>

      {/* Search */}
      <div className="px-gutter-md py-gutter-sm bg-surface border-b border-outline-variant">
        <Input
          placeholder="Search Item ID, name, owner..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          icon="search"
          iconPosition="left"
          className="w-full max-w-md"
        />
      </div>

      {/* Catalog Table */}
      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader scope="col" className="border-r border-outline-variant w-[150px]">Item ID</TableHeader>
              <TableHeader scope="col" className="border-r border-outline-variant">Item Name</TableHeader>
              <TableHeader scope="col" width="96px" className="border-r border-outline-variant">Type</TableHeader>
              <TableHeader scope="col" width="80px" className="border-r border-outline-variant">Rev</TableHeader>
              <TableHeader scope="col" width="112px" className="border-r border-outline-variant">Status</TableHeader>
              <TableHeader scope="col" width="112px" className="text-right">Lock / Ver</TableHeader>
              <TableHeader scope="col" width="80px" className="text-center">Actions</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredItems.map(item => {
              const isSelected = item.id === selectedId;
              const typeIcon = item.type === 'Assembly' ? 'deployed_code' : item.type === 'Electrical' ? 'electric_bolt' : 'hardware';
              return (
                <TableRow
                  key={item.id}
                  selected={isSelected}
                  onClick={() => handleRowClick(item.id)}
                  zebra
                >
                  <TableCell className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-primary border-r border-outline-variant">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <Icon name={typeIcon} size="sm" className="text-on-surface-variant" />
                      {item.id}
                    </span>
                  </TableCell>
                  <TableCell className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface border-r border-outline-variant">
                    {item.name}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-gutter-sm font-body text-body-sm text-on-surface-variant border-r border-outline-variant flex items-center">
                    {item.type}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-on-surface border-r border-outline-variant">
                    {item.rev}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-gutter-sm border-r border-outline-variant">
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-on-surface-variant text-right tabular-nums">
                    {item.ver}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-gutter-sm text-center">
                    <button
                      type="button"
                      aria-label={`Edit ${item.id}`}
                      onClick={(e) => { e.stopPropagation(); onEdit(item.id); }}
                      className="w-6 h-6 inline-flex items-center justify-center rounded-sm text-light-on-surface-variant hover:text-primary hover:bg-light-surface-container"
                    >
                      <Icon name="edit" size="sm" className="text-[14px]" />
                    </button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};