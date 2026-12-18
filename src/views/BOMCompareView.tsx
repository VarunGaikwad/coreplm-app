// BOM Compare View
import React, { useState, useCallback } from 'react';
import type { DiffRow } from '../types';
import { 
  Header, IconRail, CommandStrip,
  BOMCompare,
  Modal
} from '../components';
import { initialDiffRows } from '../data/initialData';

export const BOMCompareView: React.FC = () => {
  const [diffRows] = useState<DiffRow[]>(initialDiffRows);
  const [diffFilter, setDiffFilter] = useState<'all' | 'diff'>('all');
  const [showCopyModal, setShowCopyModal] = useState(false);

  const handleCopyBOM = useCallback(() => {
    setShowCopyModal(true);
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
    { icon: 'content_copy', label: 'Copy', onClick: handleCopyBOM, variant: 'primary' as const },
    { icon: 'account_tree', label: 'Open', onClick: () => window.location.href = '/bom', variant: 'secondary' as const },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header
        title="ASM-4021 — BOM Compare &amp; Revision Copy"
        subtitle="COREPLM"
        breadcrumb={['Engineering', 'BOM Compare', 'ASM-4021']}
        onSearch={() => {}}
      />

      <div className="flex-1 flex min-h-0">
        <IconRail items={railItems} bottomItems={bottomRailItems} />

        <div className="flex-1 min-w-0 flex flex-col">
          <BOMCompare
            rows={diffRows}
            filter={diffFilter}
            onFilterChange={setDiffFilter}
            onCopyBOM={handleCopyBOM}
            baselineRev="Rev A"
            targetRev="Rev B"
          />
        </div>

        <CommandStrip items={commandItems} />
      </div>

      {/* Copy BOM Confirmation Modal */}
      <Modal
        isOpen={showCopyModal}
        onClose={() => setShowCopyModal(false)}
        title="BOM Copied to Rev C"
        size="md"
      >
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-sm text-light-on-surface">
            Cloned 5 active BOM lines from <strong className="font-mono">ASM-4021 Rev B</strong> into <strong className="font-mono">Rev C (Working)</strong> with optimistic lock <strong className="font-mono">v1</strong>.
          </p>
          <div className="flex justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => setShowCopyModal(false)}
              className="px-gutter-md py-gutter-xs rounded-sm bg-secondary text-on-secondary font-label text-label-sm"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};