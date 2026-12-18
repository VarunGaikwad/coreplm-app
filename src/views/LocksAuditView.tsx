// Locks & Lifecycle Audit View
import React, { useState, useCallback } from 'react';
import type { LockRow } from '../types';
import { 
  Header, IconRail, CommandStrip,
  LocksAudit,
  AlertModal
} from '../components';
import { initialLockRows } from '../data/initialData';

export const LocksAuditView: React.FC = () => {
  const [lockRows, setLockRows] = useState<LockRow[]>(initialLockRows);
  const [showConflictModal, setShowConflictModal] = useState(false);

  const handleCheckIn = useCallback((index: number) => {
    setLockRows(prev => prev.map((row, i) => 
      i === index ? { ...row, locked: false, holder: 'Available', ver: row.ver + 1 } : row
    ));
  }, []);

  const handleTestConflict = useCallback(() => {
    setShowConflictModal(true);
  }, []);

  // Icon Rail Items
  const railItems = [
    { icon: 'home', label: 'Home', view: 'home' as const },
    { icon: 'folder_open', label: 'Catalog', view: 'catalog' as const },
    { icon: 'account_tree', label: 'BOM', view: 'bom' as const },
    { icon: 'compare_arrows', label: 'Compare', view: 'compare' as const },
    { icon: 'lock', label: 'Locks', view: 'locks' as const },
    { icon: 'add_box', label: 'Create', view: 'catalog' as const },
    { icon: 'content_copy', label: 'Revise', view: 'bom' as const },
  ] as const;

  const bottomRailItems = [
    { icon: 'notifications', label: 'Alerts', view: 'locks' as const },
  ] as const;

  // Command Strip Items
  const commandItems = [
    { icon: 'account_tree', label: 'BOM', onClick: () => window.location.href = '/bom', variant: 'secondary' as const },
    { icon: 'inventory_2', label: 'Items', onClick: () => window.location.href = '/catalog', variant: 'primary' as const },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header
        title="BOM Checkouts, Optimistic Locks &amp; Lifecycle"
        subtitle="COREPLM"
        breadcrumb={['Engineering', 'Locks & Lifecycle']}
        onSearch={() => {}}
      />

      <div className="flex-1 flex min-h-0">
        <IconRail items={railItems} bottomItems={bottomRailItems} />

        <div className="flex-1 min-w-0 flex flex-col">
          <LocksAudit
            rows={lockRows}
            onCheckIn={handleCheckIn}
            onTestConflict={handleTestConflict}
          />
        </div>

        <CommandStrip items={commandItems} />
      </div>

      {/* Optimistic Lock Conflict Modal */}
      <AlertModal
        isOpen={showConflictModal}
        onClose={() => setShowConflictModal(false)}
        title="Optimistic Lock Mismatch"
        message={
          <>
            Attempted save with stale version <strong className="font-mono">v13</strong>. 
            Current database version is <strong className="font-mono">v14</strong>. 
            Reload latest state before committing changes.
          </>
        }
        variant="warning"
        confirmLabel="Reload Latest"
        onConfirm={() => setShowConflictModal(false)}
      />
    </div>
  );
};