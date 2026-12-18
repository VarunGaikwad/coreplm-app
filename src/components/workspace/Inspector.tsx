// Inspector component (Properties & Revisions panel) - Teamcenter AW style
import React from 'react';
import type { BOMRow, TabName, RevisionEntry, WhereUsedEntry } from '../../types';
import { 
  TabPanel, StatusBadge, Button 
} from '../ui';

interface InspectorProps {
  selectedRow: BOMRow | null;
  activeTab: TabName;
  onTabChange: (tabId: string) => void;
  revisionEntries: RevisionEntry[];
  whereUsedEntries: WhereUsedEntry[];
  lockVer: number;
  checkedOut: boolean;
  onEditItem: () => void;
  onReviseAndCopy: () => void;
  onSimulateConflict: () => void;
}

export const Inspector: React.FC<InspectorProps> = ({
  selectedRow,
  activeTab,
  onTabChange,
  revisionEntries,
  whereUsedEntries,
  lockVer,
  checkedOut,
  onEditItem,
  onReviseAndCopy,
  onSimulateConflict,
}) => {
  if (!selectedRow) return null;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'revisions', label: 'Revisions' },
    { id: 'whereused', label: 'Where Used' },
    { id: 'locks', label: 'Locks' },
  ];

  const activateTab = (tabName: string) => {
    onTabChange(tabName as TabName);
  };

  return (
    <section aria-label="Object Properties and Revisions" className="w-[380px] shrink-0 bg-light-surface flex flex-col">
      <div className="px-gutter-md pt-gutter-xs border-b border-light-outline-variant flex items-center gap-gutter-md bg-light-surface-container-low">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            data-tab={tab.id}
            className={`tc-tab pb-1.5 border-b-2 font-label text-label-sm ${
              activeTab === tab.id
                ? 'border-light-primary text-light-primary'
                : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
            }`}
            onClick={() => activateTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Overview */}
      <TabPanel id="overview" activeTab={activeTab} className="p-gutter-md flex flex-col gap-gutter-md overflow-y-auto">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-1">
          <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Properties</h2>
          <Button variant="ghost" size="sm" onClick={onEditItem}>
            Edit Item
          </Button>
        </div>
        <dl className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-sm text-body-sm">
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Item ID</dt><dd id="prop-id" className="font-mono text-mono-sm text-light-primary">{selectedRow.partId}</dd></div>
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Owner</dt><dd id="prop-owner" className="text-light-on-surface">Aarav Mehta</dd></div>
          <div className="col-span-2 flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Item Name</dt><dd id="prop-name" className="font-label text-label-lg text-light-on-surface">{selectedRow.name}</dd></div>
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Revision</dt><dd id="prop-rev" className="font-mono text-mono-sm text-light-on-surface">{selectedRow.rev}</dd></div>
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Lock Ver</dt><dd id="prop-ver" className="font-mono text-mono-sm text-light-on-surface">v{lockVer}</dd></div>
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Lifecycle</dt><dd id="prop-status" className="font-label text-label-lg text-status-working"><StatusBadge status={selectedRow.status} /></dd></div>
          <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Unit</dt><dd className="text-light-on-surface">Each (EA)</dd></div>
        </dl>

        <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">Revision History</span>
          <div className="border border-light-outline-variant rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">Rev</th>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">State</th>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">Notes</th>
                </tr>
              </thead>
              <tbody id="rev-history-tbody" className="divide-y divide-light-outline-variant text-body-sm">
                {revisionEntries.map((entry, index) => (
                  <tr key={index}>
                    <td className="px-gutter-sm py-1 font-mono text-mono-sm text-light-primary">{entry.rev}</td>
                    <td className="px-gutter-sm py-1"><StatusBadge status={entry.status} /></td>
                    <td className="px-gutter-sm py-1 font-mono text-mono-sm text-light-on-surface-variant">{entry.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </TabPanel>

      {/* Tab: Revisions */}
      {activeTab === 'revisions' && (
        <TabPanel id="revisions" activeTab={activeTab} className="p-gutter-md flex flex-col gap-gutter-md">
          <p className="font-body text-body-sm text-light-on-surface-variant">Create a new Working revision by copying the current BOM structure, or release a Working revision.</p>
          <Button variant="primary" onClick={onReviseAndCopy} className="w-fit">
            Create Revision &amp; Copy BOM
          </Button>
        </TabPanel>
      )}

      {/* Tab: Where Used */}
      {activeTab === 'whereused' && (
        <TabPanel id="whereused" activeTab={activeTab} className="p-gutter-md flex flex-col gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-surface-variant">Parent assemblies referencing <strong id="wu-part-id" className="font-mono">{selectedRow.partId}</strong>:</p>
          <div className="border border-light-outline-variant rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">Parent</th>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">Rev</th>
                  <th className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant text-right">Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-body-sm">
                {whereUsedEntries.map((entry, index) => (
                  <tr key={index}>
                    <td className="px-gutter-sm py-1 font-mono text-mono-sm text-light-primary">{entry.parentAssembly}</td>
                    <td className="px-gutter-sm py-1 font-mono text-mono-sm text-light-on-surface">{entry.rev}</td>
                    <td className="px-gutter-sm py-1 font-mono text-mono-sm text-right">{entry.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabPanel>
      )}

      {/* Tab: Locks */}
      {activeTab === 'locks' && (
        <TabPanel id="locks" activeTab={activeTab} className="p-gutter-md flex flex-col gap-gutter-md">
          <div className="p-gutter-md rounded-sm bg-status-lock-container text-on-status-lock-container border border-light-outline-variant flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg">Active BOM Checkout</span>
            <span id="locks-tab-desc" className="font-body text-body-sm">
              {checkedOut
                ? `Held by Aarav Mehta on ${selectedRow.partId} ${selectedRow.rev} (Optimistic Lock v${lockVer}).`
                : `No active checkout on ${selectedRow.partId} ${selectedRow.rev} (Optimistic Lock v${lockVer}).`}
            </span>
          </div>
          <Button variant="ghost" onClick={onSimulateConflict} className="w-fit">
            Simulate Lock Conflict
          </Button>
        </TabPanel>
      )}
    </section>
  );
};