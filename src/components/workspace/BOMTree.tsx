// BOM Tree component - Teamcenter AW style
import React, { useCallback, useMemo } from 'react';
import type { BOMRow, LifecycleStatus } from '../../types';
import { 
  Table, TableHead, TableBody, TableRow, TableHeader, TableCell,
  Icon, Button, StatusBadge 
} from '../ui';
import { getVisibleRows } from '../../utils/helpers';

interface BOMTreeProps {
  rows: BOMRow[];
  selectedRowId: string;
  onRowSelect: (rowId: string) => void;
  onRowToggle: (rowId: string) => void;
  onQtyChange: (rowId: string, qty: string) => void;
  onRowDelete: (rowId: string) => void;
  checkedOut: boolean;
  searchQuery: string;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  lockVer?: number;
  onCheckoutToggle?: () => void;
  onAddLine?: () => void;
}

const statusColors: Record<LifecycleStatus, string> = {
  Working: 'text-primary',
  Released: 'text-status-released',
  Obsolete: 'text-status-obsolete',
};

export const BOMTree: React.FC<BOMTreeProps> = ({
  rows,
  selectedRowId,
  onRowSelect,
  onRowToggle,
  onQtyChange,
  onRowDelete,
  checkedOut,
  searchQuery,
  onExpandAll,
  onCollapseAll,
  lockVer = 14,
  onCheckoutToggle,
  onAddLine,
}) => {
  const visibleRows = useMemo(
    () => getVisibleRows(rows, searchQuery),
    [rows, searchQuery]
  );

  const handleToggle = useCallback((e: React.MouseEvent, rowId: string) => {
    e.stopPropagation();
    onRowToggle(rowId);
  }, [onRowToggle]);

  const handleQtyChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, rowId: string) => {
    e.stopPropagation();
    onQtyChange(rowId, e.target.value);
  }, [onQtyChange]);

  const handleDelete = useCallback((e: React.MouseEvent, rowId: string) => {
    e.stopPropagation();
    onRowDelete(rowId);
  }, [onRowDelete]);

  const handleRowClick = useCallback((rowId: string) => {
    onRowSelect(rowId);
  }, [onRowSelect]);

  return (
    <section aria-label="BOM Structure Tree" className="flex-1 min-w-0 bg-light-surface border-r border-light-outline-variant flex flex-col">
      {/* Toolbar */}
      <div className="px-gutter-md py-gutter-xs bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <Button
            variant="primary"
            size="sm"
            icon="add"
            onClick={onAddLine}
            disabled={!onAddLine}
          >
            Add Line
          </Button>
          <Button
            variant="secondary"
            size="sm"
            icon="lock_open"
            onClick={onCheckoutToggle}
          >
            {checkedOut ? `Check In (v${lockVer})` : 'Check Out BOM'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="unfold_more"
            onClick={onExpandAll}
          >
            Expand
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="unfold_less"
            onClick={onCollapseAll}
          >
            Collapse
          </Button>
        </div>
        <span id="tc-lock-hint" className="font-mono text-mono-sm text-on-status-lock-container bg-status-lock-container px-gutter-sm py-0.5 rounded-sm shrink-0" data-design-text-token="mono-sm">
          {checkedOut ? `Checked Out · v${lockVer}` : `Read-Only · v${lockVer}`}
        </span>
      </div>

      {/* Tree Table */}
      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader scope="col" className="px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">
                Element (Item ID &amp; Name)
              </TableHeader>
              <TableHeader scope="col" className="w-16 px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">
                Find
              </TableHeader>
              <TableHeader scope="col" className="w-20 px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant text-right border-r border-light-outline-variant">
                Qty
              </TableHeader>
              <TableHeader scope="col" className="w-16 px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">
                Rev
              </TableHeader>
              <TableHeader scope="col" className="w-24 px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">
                Status
              </TableHeader>
              <TableHeader scope="col" className="w-12 px-gutter-xs py-1.5 font-label text-label-sm text-light-on-surface-variant text-center">
                Del
              </TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map(row => {
              const isSelected = row.id === selectedRowId;
              const pad = row.level > 0 ? `pl-${row.level * 4}` : '';
              const toggleIcon = row.expanded ? 'arrow_drop_down' : 'arrow_right';

              return (
                <TableRow
                  key={row.id}
                  selected={isSelected}
                  onClick={() => handleRowClick(row.id)}
                  className="cursor-pointer transition-colors duration-state-change"
                >
                  <TableCell className="px-gutter-md py-1.5 border-r border-light-outline-variant">
                    <div className={`flex items-center gap-gutter-xs ${pad}`}>
                      {row.hasChildren ? (
                        <button
                          type="button"
                          onClick={(e) => handleToggle(e, row.id)}
                          aria-label={`Toggle ${row.partId}`}
                          className="w-5 h-5 inline-flex items-center justify-center rounded-sm hover:bg-light-surface-container text-light-on-surface-variant"
                        >
                          <Icon name={toggleIcon} size="sm" />
                        </button>
                      ) : (
                        <span className="w-5 inline-block" />
                      )}
                      <Icon 
                        name={row.hasChildren ? 'deployed_code' : 'hardware'} 
                        size="sm" 
                        className="text-light-secondary" 
                      />
                      <span className={`font-mono text-mono-sm ${statusColors[row.status]}`}>
                        {row.partId}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface truncate">{row.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-gutter-sm py-1.5 font-mono text-mono-sm text-light-on-surface-variant border-r border-light-outline-variant tabular-nums">
                    {row.find}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-1.5 text-right border-r border-light-outline-variant">
                    {checkedOut && row.level > 0 ? (
                      <input
                        type="text"
                        value={row.qty}
                        onChange={(e) => handleQtyChange(e, row.id)}
                        aria-label={`Qty ${row.partId}`}
                        className="w-20 text-right px-gutter-xs py-0.5 rounded-sm border border-light-outline-variant font-mono text-mono-sm tabular-nums bg-light-surface"
                      />
                    ) : (
                      <span className="w-20 inline-block text-right font-mono text-mono-sm tabular-nums">{row.qty}</span>
                    )}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-1.5 font-mono text-mono-sm text-light-on-surface border-r border-light-outline-variant">
                    {row.rev}
                  </TableCell>
                  <TableCell className="px-gutter-sm py-1.5 border-r border-light-outline-variant">
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="px-gutter-xs py-1.5 text-center">
                    {checkedOut && row.level > 0 ? (
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, row.id)}
                        aria-label={`Delete ${row.partId}`}
                        className="w-6 h-6 inline-flex items-center justify-center rounded-sm text-light-on-surface-variant hover:bg-light-error-container hover:text-light-error"
                      >
                        <Icon name="delete" size="sm" />
                      </button>
                    ) : (
                      <span className="text-light-on-surface-variant">—</span>
                    )}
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