// Locks & Lifecycle Audit component
import React from 'react';
import type { LockRow } from '../../types';
import { 
  Table, TableHead, TableBody, TableRow, TableHeader, TableCell,
  Button, StatusBadge 
} from '../ui';

interface LocksAuditProps {
  rows: LockRow[];
  onCheckIn: (index: number) => void;
  onTestConflict: () => void;
}

export const LocksAudit: React.FC<LocksAuditProps> = ({
  rows,
  onCheckIn,
  onTestConflict,
}) => {
  return (
    <main className="flex-1 min-w-0 bg-surface flex flex-col">
      <div className="px-gutter-lg py-gutter-sm bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-gutter-md">
        <span className="font-label text-label-lg text-on-surface">Active BOM Checkouts &amp; Optimistic Lock Versions</span>
        <Button variant="ghost" onClick={onTestConflict}>
          Test Version Conflict
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader scope="col" className="border-r border-outline-variant">Assembly</TableHeader>
              <TableHeader scope="col" width="80px" className="border-r border-outline-variant">Rev</TableHeader>
              <TableHeader scope="col" width="112px" className="border-r border-outline-variant">Lifecycle</TableHeader>
              <TableHeader scope="col" width="96px" className="border-r border-outline-variant">Lock Ver</TableHeader>
              <TableHeader scope="col" width="176px" className="border-r border-outline-variant">Checked Out By</TableHeader>
              <TableHeader scope="col" width="144px">Action</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="px-gutter-md py-gutter-sm border-r border-outline-variant">
                  <span className="font-mono text-mono-sm text-primary">{row.id}</span>
                  <span className="font-body text-body-sm text-on-surface ml-gutter-xs">{row.name}</span>
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-on-surface border-r border-outline-variant">
                  {row.rev}
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm border-r border-outline-variant">
                  <StatusBadge status={row.status} />
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm font-mono text-mono-sm text-on-surface border-r border-outline-variant">
                  v{row.ver}
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm border-r border-outline-variant">
                  {row.locked ? (
                    <span className="px-gutter-xs rounded-sm font-label text-label-sm bg-status-lock-container text-on-status-lock-container">
                      {row.holder}
                    </span>
                  ) : (
                    <span className="font-body text-body-sm">{row.holder}</span>
                  )}
                </TableCell>
                <TableCell className="px-gutter-sm py-gutter-sm">
                  {row.locked && row.own ? (
                    <Button 
                      variant="primary" 
                      size="sm" 
                      onClick={() => onCheckIn(index)}
                    >
                      Check In
                    </Button>
                  ) : row.locked && !row.own ? (
                    <span className="font-label text-label-sm text-on-surface-variant" title="No force-unlock endpoint available">
                      Locked by Owner
                    </span>
                  ) : (
                    <span className="font-body text-body-sm text-on-surface-variant">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
};