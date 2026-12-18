// BOM Workspace View - Teamcenter AW Style
import React, { useState, useCallback } from 'react';
import type { BOMRow, TabName } from '../types';
import { 
  Header, IconRail, ObjectTitleBar, CommandStrip,
  BOMTree, Inspector,
  FormModal, AlertModal, Input
} from '../components';
import { initialBOMRows, initialRevisionEntries, initialWhereUsedEntries } from '../data/initialData';
import { 
  createNewBOMRow, 
  getDescendantIds, 
  removeRowsByIds,
  getNextRevisionLetter 
} from '../utils/helpers';

export const BOMWorkspace: React.FC = () => {
  // BOM State
  const [bomRows, setBomRows] = useState<BOMRow[]>(initialBOMRows);
  const [selectedRowId, setSelectedRowId] = useState<string>('r0');
  const [checkedOut, setCheckedOut] = useState(true);
  const [lockVer, setLockVer] = useState(14);
  const [revCounter, setRevCounter] = useState(2);
  const [revRule, setRevRule] = useState('Rev B');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Inspector State
  const [activeTab, setActiveTab] = useState<TabName>('overview');
  const [revisionEntries] = useState(initialRevisionEntries);
  const [whereUsedEntries] = useState(initialWhereUsedEntries);
  
  // Modal State
  const [showItemModal, setShowItemModal] = useState(false);
  const [itemModalMode, setItemModalMode] = useState<'create' | 'edit' | 'add-child'>('create');
  const [showReviseModal, setShowReviseModal] = useState(false);
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [conflictMessage, setConflictMessage] = useState('');
  const [reviseCopyMode, setReviseCopyMode] = useState<'copy' | 'empty'>('copy');
  
  // Form State
  const [itemFormData, setItemFormData] = useState({ id: '', name: '', find: '0050', qty: '1.00' });

  // Computed
  const selectedRow = bomRows.find(r => r.id === selectedRowId) || null;
  const rootRow = bomRows[0];

  // BOM Tree Handlers
  const handleRowSelect = useCallback((rowId: string) => {
    setSelectedRowId(rowId);
    setActiveTab('overview');
  }, []);

  const handleRowToggle = useCallback((rowId: string) => {
    setBomRows(prev => prev.map(row => 
      row.id === rowId ? { ...row, expanded: !row.expanded } : row
    ));
  }, []);

  const handleQtyChange = useCallback((rowId: string, qty: string) => {
    setBomRows(prev => prev.map(row => 
      row.id === rowId ? { ...row, qty } : row
    ));
  }, []);

  const handleRowDelete = useCallback((rowId: string) => {
    const idsToRemove = getDescendantIds(rowId, bomRows);
    setBomRows(prev => removeRowsByIds(prev, idsToRemove));
    if (idsToRemove.has(selectedRowId)) {
      setSelectedRowId(bomRows[0]?.id || 'r0');
    }
  }, [bomRows, selectedRowId]);

  const handleExpandAll = useCallback(() => {
    setBomRows(prev => prev.map(row => 
      row.hasChildren ? { ...row, expanded: true } : row
    ));
  }, []);

  const handleCollapseAll = useCallback(() => {
    setBomRows(prev => prev.map(row => 
      row.level > 0 && row.hasChildren ? { ...row, expanded: false } : row
    ));
  }, []);

  // Checkout Toggle
  const handleCheckoutToggle = useCallback(() => {
    setCheckedOut(prev => {
      const newCheckedOut = !prev;
      if (!newCheckedOut) {
        setLockVer(v => v + 1);
      }
      return newCheckedOut;
    });
  }, []);

  // Revision Rule Change
  const handleRevisionChange = useCallback((value: string) => {
    setRevRule(value);
    setBomRows(prev => prev.map((row, i) => 
      i === 0 ? { ...row, rev: value, status: value === 'Rev A' ? 'Released' : 'Working' } : row
    ));
    setCheckedOut(value !== 'Rev A');
    if (value === 'Rev A') {
      setLockVer(v => v + 1);
    }
  }, []);

  // Release/Obsolete
  const handleRelease = useCallback(() => {
    setBomRows(prev => prev.map((row, i) => 
      i === 0 ? { ...row, status: 'Released' } : row
    ));
    setCheckedOut(false);
    setLockVer(v => v + 1);
  }, []);

  const handleObsolete = useCallback(() => {
    setBomRows(prev => prev.map((row, i) => 
      i === 0 ? { ...row, status: 'Obsolete' } : row
    ));
    setCheckedOut(false);
    setLockVer(v => v + 1);
  }, []);

  // Item Modal
  const openItemModal = useCallback((mode: 'create' | 'edit' | 'add-child') => {
    setItemModalMode(mode);
    if (mode === 'edit' && selectedRow) {
      setItemFormData({ id: selectedRow.partId, name: selectedRow.name, find: selectedRow.find, qty: selectedRow.qty });
    } else {
      setItemFormData({ id: '', name: '', find: '0050', qty: '1.00' });
    }
    setShowItemModal(true);
  }, [selectedRow]);

  const handleItemSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const { id, name, find, qty } = itemFormData;
    
    if (itemModalMode === 'edit' && selectedRow) {
      setBomRows(prev => prev.map(row => 
        row.id === selectedRowId ? { ...row, name } : row
      ));
    } else {
      const parentId = itemModalMode === 'add-child' ? selectedRowId : 'r0';
      const newRow = createNewBOMRow(parentId, id, name, bomRows);
      setBomRows(prev => [...prev, { ...newRow, find, qty }]);
    }
    
    setShowItemModal(false);
    setItemFormData({ id: '', name: '', find: '0050', qty: '1.00' });
  }, [itemModalMode, itemFormData, selectedRow, selectedRowId, bomRows]);

  // Revise Modal
  const handleReviseSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const copyMode = reviseCopyMode;
    const newRev = `Rev ${getNextRevisionLetter(revCounter)}`;
    
    setRevCounter(c => c + 1);
    setRevRule(newRev);
    
    let newRows: BOMRow[];
    if (copyMode === 'empty') {
      newRows = [bomRows[0]];
    } else {
      newRows = [...bomRows];
    }
    
    newRows = newRows.map((row, i) => 
      i === 0 ? { ...row, rev: newRev, status: 'Working' } : row
    );
    
    setBomRows(newRows);
    setCheckedOut(true);
    setShowReviseModal(false);
    setReviseCopyMode('copy');
  }, [reviseCopyMode, revCounter, bomRows]);

  // Conflict Modal
  const handleSimulateConflict = useCallback(() => {
    setConflictMessage(
      `Expected lock version <strong class="font-mono">v${lockVer}</strong>, but server holds <strong class="font-mono">v${lockVer + 1}</strong>. Reload latest revision before saving.`
    );
    setShowConflictModal(true);
  }, [lockVer]);

  const handleConflictReload = useCallback(() => {
    setLockVer(v => v + 1);
    setShowConflictModal(false);
  }, []);

  // Icon Rail Items
  const railItems = [
    { icon: 'home', label: 'Home', view: 'home' as const },
    { icon: 'folder_open', label: 'Catalog', view: 'catalog' as const },
    { icon: 'account_tree', label: 'BOM', view: 'bom' as const },
    { icon: 'compare_arrows', label: 'Compare', view: 'compare' as const },
    { icon: 'description', label: 'Detail', view: 'detail' as const },
    { icon: 'lock', label: 'Locks', view: 'locks' as const, badge: '2' },
  ] as const;

  const bottomRailItems = [
    { icon: 'notifications', label: 'Alerts', view: 'locks' as const },
  ] as const;

  // Object Title Bar commands
  const rightCommands = [
    { icon: 'add_box', label: 'New Item', onClick: () => openItemModal('create'), variant: 'default' as const },
    { icon: 'content_copy', label: 'Revise & Copy', onClick: () => setShowReviseModal(true), variant: 'default' as const },
    { icon: 'verified', label: 'Release', onClick: handleRelease, variant: 'secondary' as const },
    { icon: 'block', label: 'Obsolete', onClick: handleObsolete, variant: 'ghost' as const, disabled: true, title: 'Pending /obsolete backend endpoint' },
  ] as const;

  // Command Strip items (vertical right rail)
  const commandItems = [
    { icon: 'add_box', label: 'New', onClick: () => openItemModal('create'), variant: 'primary' as const },
    { icon: 'edit_square', label: 'Edit', onClick: () => openItemModal('edit') },
    { icon: 'content_copy', label: 'Revise', onClick: () => setShowReviseModal(true), variant: 'secondary' as const },
    { icon: 'verified', label: 'Release', onClick: handleRelease, variant: 'secondary' as const },
    { icon: 'block', label: 'Obsolete', onClick: handleObsolete, variant: 'ghost' as const, disabled: true },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header
        title="ASM-4021 — Planetary Gearbox Assembly"
        subtitle="COREPLM"
        breadcrumb={['Engineering', 'BOM Workspace', 'ASM-4021']}
        onSearch={setSearchQuery}
      />

      <div className="flex-1 flex min-h-0">
        <IconRail items={railItems} bottomItems={bottomRailItems} />

        <div className="flex-1 min-w-0 flex flex-col">
          <ObjectTitleBar
            title="ASM-4021 — Planetary Gearbox Assembly"
            revision={revRule}
            lifecycle={rootRow?.status}
            lockVersion={`v${lockVer} (You)`}
            onRevisionChange={handleRevisionChange}
            revisionOptions={[
              { value: 'Rev B', label: 'Rev B (Working)' },
              { value: 'Rev A', label: 'Rev A (Released)' },
            ]}
            rightCommands={rightCommands}
          />

          <div className="flex-1 flex min-h-0">
            <BOMTree
              rows={bomRows}
              selectedRowId={selectedRowId}
              onRowSelect={handleRowSelect}
              onRowToggle={handleRowToggle}
              onQtyChange={handleQtyChange}
              onRowDelete={handleRowDelete}
              checkedOut={checkedOut}
              searchQuery={searchQuery}
              onExpandAll={handleExpandAll}
              onCollapseAll={handleCollapseAll}
              lockVer={lockVer}
              onCheckoutToggle={handleCheckoutToggle}
            />

            <Inspector
              selectedRow={selectedRow}
              activeTab={activeTab}
              onTabChange={(tabId: string) => setActiveTab(tabId as TabName)}
              revisionEntries={revisionEntries}
              whereUsedEntries={whereUsedEntries}
              lockVer={lockVer}
              checkedOut={checkedOut}
              onEditItem={() => openItemModal('edit')}
              onReviseAndCopy={() => setShowReviseModal(true)}
              onSimulateConflict={handleSimulateConflict}
            />
          </div>
        </div>

        <CommandStrip items={commandItems} />
      </div>

      {/* Modals */}
      <FormModal
        isOpen={showItemModal}
        onClose={() => setShowItemModal(false)}
        title={itemModalMode === 'edit' ? `Edit ${selectedRow?.partId}` : itemModalMode === 'add-child' ? 'Add BOM Line' : 'Create New Item'}
        onSubmit={handleItemSubmit}
        submitLabel="Save"
        size="md"
      >
        <Input
          label="Item ID"
          value={itemFormData.id}
          onChange={(e) => setItemFormData({ ...itemFormData, id: e.target.value.toUpperCase() })}
          placeholder="e.g. BRG-099"
          required
          disabled={itemModalMode === 'edit'}
        />
        <Input
          label="Item Name"
          value={itemFormData.name}
          onChange={(e) => setItemFormData({ ...itemFormData, name: e.target.value })}
          placeholder="e.g. Ceramic Thrust Washer"
          required
        />
        <div className="grid grid-cols-2 gap-gutter-sm">
          <Input
            label="Find #"
            value={itemFormData.find}
            onChange={(e) => setItemFormData({ ...itemFormData, find: e.target.value })}
            placeholder="e.g. 0050"
          />
          <Input
            label="Quantity"
            value={itemFormData.qty}
            onChange={(e) => setItemFormData({ ...itemFormData, qty: e.target.value })}
            placeholder="e.g. 1.00"
          />
        </div>
      </FormModal>

      <FormModal
        isOpen={showReviseModal}
        onClose={() => setShowReviseModal(false)}
        title="Revise &amp; Copy BOM"
        onSubmit={handleReviseSubmit}
        submitLabel="Create Revision"
        size="md"
      >
        <p className="font-body text-body-sm text-on-surface-variant">
          Creates a new Working revision of <strong className="font-mono">ASM-4021</strong> and optionally copies the current BOM structure.
        </p>
        <label className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
          <input
            type="radio"
            name="tcCopyMode"
            value="copy"
            checked={reviseCopyMode === 'copy'}
            onChange={() => setReviseCopyMode('copy')}
            className="text-secondary focus:ring-secondary"
          />
          <span>Copy existing BOM structure</span>
        </label>
        <label className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
          <input
            type="radio"
            name="tcCopyMode"
            value="empty"
            checked={reviseCopyMode === 'empty'}
            onChange={() => setReviseCopyMode('empty')}
            className="text-secondary focus:ring-secondary"
          />
          <span>Start with empty BOM</span>
        </label>
      </FormModal>

      <AlertModal
        isOpen={showConflictModal}
        onClose={() => setShowConflictModal(false)}
        title="Optimistic Lock Conflict (409)"
        message={<div dangerouslySetInnerHTML={{ __html: conflictMessage }} />}
        variant="warning"
        confirmLabel="Reload Latest"
        onConfirm={handleConflictReload}
        cancelLabel="Dismiss"
        showCancel
      />
    </div>
  );
};