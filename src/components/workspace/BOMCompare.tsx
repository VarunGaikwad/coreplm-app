// BOM Compare component
import React, { useMemo } from 'react';
import type { DiffRow } from '../../types';
import { 
  Table, TableHead, TableBody, TableRow, TableHeader, TableCell,
  Button, DiffBadge, StatusBadge 
} from '../ui';

interface BOMCompareProps {
  rows: DiffRow[];
  filter: 'all' | 'diff';
  onFilterChange: (filter: 'all' | 'diff') => void;
  onCopyBOM: () => void;
  baselineRev: string;
  targetRev: string;
}

const diffCounts = (rows: DiffRow[]) => {
  return {
    added: rows.filter(r => r.diff === 'Added').length,
    changed: rows.filter(r => r.diff === 'Changed').length,
    removed: rows.filter(r => r.diff === 'Removed').length,
  };
};

export const BOMCompare: React.FC<BOMCompareProps> = ({
  rows,
  filter,
  onFilterChange,
  onCopyBOM,
  baselineRev,
  targetRev,
}) => {
  const counts = useMemo(() => diffCounts(rows), [rows]);
  const filteredRows = useMemo(
    () => filter === 'diff' ? rows.filter(r => r.diff !== 'Unchanged') : rows,
    [rows, filter]
  );

  return (
    <main className="flex-1 min-w-0 bg-surface flex flex-col">
      {/* Toolbar */}
      <div className="px-gutter-lg py-gutter-sm bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <label className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface">
            <span>Show:</span>
            <select
              value={filter}
              onChange={(e) => onFilterChange(e.target.value as 'all' | 'diff')}
              className="px-gutter-sm py-gutter-xs rounded-sm border border-outline-variant bg-surface font-body text-body-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="all">All Lines ({rows.length})</option>
              <option value="diff">Differences Only ({counts.added + counts.changed + counts.removed})</option>
            </select>
          </label>
          <span className="px-gutter-xs py-gutter-xs rounded-sm font-label text-label-sm bg-status-released-container text-on-status-released-container">
            +{counts.added} Added
          </span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm font-label text-label-sm bg-status-lock-container text-on-status-lock-container">
            ~{counts.changed} Qty Changed
          </span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm font-label text-label-sm bg-status-obsolete-container text-on-status-obsolete-container">
            -{counts.removed} Removed
          </span>
        </div>

        <Button icon="content_copy" onClick={onCopyBOM} variant="primary" size="sm">
          Copy BOM to New Rev
        </Button>
      </div>

      {/* Comparison Table */}
      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader scope="col" width="112px" className="border-r border-outline-variant">Diff</TableHeader>
              <TableHeader scope="col" width="80px" align="center" className="border-r border-outline-variant">Find</TableHeader>
              <TableHeader scope="col" className="border-r border-outline-variant">Part Number &amp; Name</TableHeader>
              <TableHeader scope="col" width="112px" align="right" className="border-r border-outline-variant">{baselineRev} Qty</TableHeader>
              <TableHeader scope="col" width="112px" align="right" className="border-r border-outline-variant">{targetRev} Qty</TableHeader>
              <TableHeader scope="col" width="140px">Target Status</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.map((row, index) => (
              <TableRow key={index} zebra>
                <TableCell className="px-gutter-md py-gutter-sm border-r border-outline-variant text-center">
                  <DiffBadge diff={row.diff} />
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-on-surface-variant border-r border-outline-variant tabular-nums" align="center">
                  {row.find}
                </TableCell>
                <TableCell className="px-gutter-md py-gutter-sm border-r border-outline-variant">
                  <span className="font-mono text-mono-sm text-primary">{row.partId}</span>
                  <span className="font-body text-body-sm text-on-surface ml-gutter-xs">{row.name}</span>
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-right text-on-surface border-r border-outline-variant tabular-nums" align="right">
                  {row.qtyA}
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-right text-on-surface border-r border-outline-variant tabular-nums" align="right">
                  {row.qtyB}
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm">
                  <StatusBadge status={row.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
};