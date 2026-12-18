// Item detail page with Revisions / Where Used / History tabs
// Teamcenter Active Workspace item-detail style
import React, { useCallback, useMemo, useState } from 'react';
import type { LifecycleStatus } from '../types';
import { Header, IconRail } from '../components';
import { initialCatalogItems } from '../data/initialData';
import { Button, Tabs, TabPanel } from '../components/ui';
import { useNavigation } from '../context/NavigationContext';

interface RevisionRow {
  rev: string;
  status: LifecycleStatus;
  lock: string;
  notes: string;
  canRelease: boolean;
}

interface WhereUsedRow {
  level: number;
  partId: string;
  name: string;
  rev: string;
  status: LifecycleStatus;
  qty: string;
}

interface ItemDetailData {
  name: string;
  type: string;
  status: LifecycleStatus;
  latestRev: string;
  uomSrc: string;
  owner: string;
  modified: string;
  created: string;
  desc: string;
  revisions: RevisionRow[];
  whereUsed: WhereUsedRow[];
  history: Array<{ event: string; time: string }>;
}

const itemDetailStore: Record<string, ItemDetailData> = {
  'ASM-4021': {
    name: 'Planetary Gearbox Assembly',
    type: 'Assembly',
    status: 'Working',
    latestRev: 'Rev B',
    uomSrc: 'EA · Make',
    owner: 'Aarav Mehta',
    modified: '2026-12-16',
    created: '2026-09-12',
    desc: '4:1 reduction planetary actuator stage with integrated 48V brushless stator and sealed output shaft.',
    revisions: [
      { rev: 'Rev B', status: 'Working', lock: 'v14 · Checked Out (You)', notes: 'Replaced Hall encoder with 14-bit magnetic encoder.', canRelease: true },
      { rev: 'Rev A', status: 'Released', lock: 'v8 · Immutable', notes: 'Initial production release baseline.', canRelease: false },
    ],
    whereUsed: [
      { level: 0, partId: 'DRV-9000', name: 'Electric Drivetrain Module', rev: 'Rev A', status: 'Released', qty: '1.00' },
      { level: 1, partId: 'VEH-100', name: 'Autonomous Rover Chassis', rev: 'Rev B', status: 'Working', qty: '4.00' },
    ],
    history: [
      { event: 'BOM Checked Out (v14) by Aarav Mehta', time: '2026-12-16 14:22' },
      { event: 'Rev B created by cloning Rev A (5 lines)', time: '2026-11-04 09:15' },
      { event: 'Rev A Released by Priya Nair', time: '2026-10-01 16:40' },
    ],
  },
  'MTR-1108': {
    name: 'Brushless Stator Core 48V',
    type: 'Electrical',
    status: 'Released',
    latestRev: 'Rev C',
    uomSrc: 'EA · Buy',
    owner: 'Priya Nair',
    modified: '2026-12-10',
    created: '2026-07-03',
    desc: 'High-slot-fill copper winding stator assembly rated for continuous 18 Nm torque.',
    revisions: [
      { rev: 'Rev C', status: 'Released', lock: 'v9 · Immutable', notes: 'Upgraded Class-H varnish insulation.', canRelease: false },
      { rev: 'Rev B', status: 'Released', lock: 'v5 · Immutable', notes: 'Reduced core lamination thickness.', canRelease: false },
    ],
    whereUsed: [
      { level: 0, partId: 'ASM-4021', name: 'Planetary Gearbox Assembly', rev: 'Rev B', status: 'Working', qty: '1.00' },
      { level: 1, partId: 'DRV-9000', name: 'Electric Drivetrain Module', rev: 'Rev A', status: 'Released', qty: '1.00' },
    ],
    history: [
      { event: 'Rev C Released by Priya Nair', time: '2026-12-10 11:05' },
      { event: 'Rev B Released by Aarav Mehta', time: '2026-09-22 08:30' },
    ],
  },
  'HSG-204': {
    name: 'CNC Aluminum Housing',
    type: 'Component',
    status: 'Working',
    latestRev: 'Rev A',
    uomSrc: 'EA · Make',
    owner: 'Rohan Verma',
    modified: '2026-12-15',
    created: '2026-10-19',
    desc: '6061-T6 billet aluminum housing with anodized thermal dissipation fins.',
    revisions: [
      { rev: 'Rev A', status: 'Working', lock: 'v6 · Locked (R. Verma)', notes: 'Added 2mm fin clearance for gearbox mounting.', canRelease: true },
    ],
    whereUsed: [
      { level: 0, partId: 'ASM-4021', name: 'Planetary Gearbox Assembly', rev: 'Rev B', status: 'Working', qty: '1.00' },
    ],
    history: [
      { event: 'Rev A created (baseline) by Rohan Verma', time: '2026-10-19 10:00' },
    ],
  },
};

const emptyDetail: ItemDetailData = {
  name: '', type: 'Component', status: 'Working', latestRev: 'Rev A', uomSrc: '—', owner: '—',
  modified: '—', created: '—', desc: '—', revisions: [], whereUsed: [], history: [],
};

const statusPill = (status: LifecycleStatus) => {
  const map: Record<LifecycleStatus, { bg: string; text: string }> = {
    Working: { bg: 'bg-status-working-container', text: 'text-on-status-working-container' },
    Released: { bg: 'bg-status-released-container', text: 'text-on-status-released-container' },
    Obsolete: { bg: 'bg-status-obsolete-container', text: 'text-on-status-obsolete-container' },
  };
  const m = map[status];
  return <span className={`px-gutter-xs py-0.5 rounded-sm font-label text-label-sm ${m.bg} ${m.text}`}>{status}</span>;
};

export const ItemDetailView: React.FC = () => {
  const { navigate } = useNavigation();
  const [itemId, setItemId] = useState<string>('ASM-4021');

  const data = useMemo(() => itemDetailStore[itemId] || emptyDetail, [itemId]);

  const handleRelease = useCallback((rev: string) => {
    alert(`Released ${itemId} ${rev}`);
  }, [itemId]);

  const handleOpenBOM = useCallback(() => navigate('bom'), [navigate]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'revisions', label: 'Revisions' },
    { id: 'whereused', label: 'Where Used' },
    { id: 'history', label: 'History' },
  ];

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header title="Item Detail" subtitle="COREPLM" breadcrumb={['Lifecycle & Objects', itemId]} searchPlaceholder="Search Item ID or part..." />

      <div className="flex-1 flex min-h-0">
        <IconRail
          items={[
            { icon: 'home', label: 'Home', view: 'home' as const },
            { icon: 'folder_open', label: 'Catalog', view: 'catalog' as const },
            { icon: 'account_tree', label: 'BOM', view: 'bom' as const },
            { icon: 'compare_arrows', label: 'Compare', view: 'compare' as const },
            { icon: 'description', label: 'Detail', view: 'detail' as const },
            { icon: 'lock', label: 'Locks', view: 'locks' as const },
            { icon: 'add_box', label: 'Create', view: 'catalog' as const },
            { icon: 'content_copy', label: 'Revise', view: 'bom' as const },
          ]}
          bottomItems={[
            { icon: 'notifications', label: 'Alerts', view: 'locks' as const },
          ]}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="px-gutter-lg py-gutter-sm border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                id="det-id"
                className={`font-mono text-mono-md text-light-primary bg-light-surface-container px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant`}
              >
                {itemId}
              </span>
              <h1 id="det-name" className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                {data.name}
              </h1>
              {statusPill(data.status)}
            </div>
            <div className="flex items-center gap-gutter-sm">
              <label className="flex items-center gap-1.5 hidden sm:flex">
                <span className="font-label text-label-sm text-light-on-surface-variant">Object:</span>
                <select
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  className="py-1 px-2 rounded-sm bg-light-surface-container border border-light-outline-variant text-on-surface font-mono text-mono-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  {initialCatalogItems.map((i) => (
                    <option key={i.id} value={i.id}>{i.id}</option>
                  ))}
                </select>
              </label>
              <Button
                icon="content_copy"
                onClick={() => navigate('bom')}
                size="sm"
              >
                New Revision &amp; Copy BOM
              </Button>
              <Button
                icon="account_tree"
                variant="default"
                size="sm"
                onClick={handleOpenBOM}
              >
                Open BOM Structure
              </Button>
            </div>
          </div>

          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

          <div className="p-gutter-lg flex flex-col gap-gutter-lg">
            <TabPanel id="overview" activeTab={activeTab} className="flex flex-col gap-gutter-lg">
              <section className="p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant grid grid-cols-2 md:grid-cols-4 gap-gutter-md text-body-sm">
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Object Type</dt><dd className="font-label text-label-sm text-light-on-surface">{data.type}</dd></div>
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Latest Revision</dt><dd className="font-mono text-mono-sm text-light-on-surface">{data.latestRev}</dd></div>
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Owner</dt><dd className="text-light-on-surface">{data.owner}</dd></div>
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">UOM / Sourcing</dt><dd className="font-mono text-mono-sm text-light-on-surface">{data.uomSrc}</dd></div>
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Last Modified</dt><dd className="font-mono text-mono-sm text-light-on-surface">{data.modified}</dd></div>
                <div className="flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Creation Date</dt><dd className="font-mono text-mono-sm text-light-on-surface">{data.created}</dd></div>
                <div className="col-span-2 flex flex-col"><dt className="text-label-sm text-light-on-surface-variant">Description</dt><dd className="text-light-on-surface-variant">{data.desc}</dd></div>
              </section>
            </TabPanel>

            <TabPanel id="revisions" activeTab={activeTab} className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-1">
                <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Revision History</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">{data.revisions.length} Revision{data.revisions.length > 1 ? 's' : ''}</span>
              </div>
              <div className="border border-light-outline-variant rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container border-b border-light-outline-variant">
                    <tr>
                      <th className="px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Revision</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Lifecycle</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Lock / Checkout</th>
                      <th className="px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Engineering Notes</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {data.revisions.map((r, idx) => (
                      <tr key={idx} className="hover:bg-light-surface-container-low">
                        <td className="px-gutter-md py-1.5 font-mono text-mono-sm text-light-primary border-r border-light-outline-variant">{r.rev}</td>
                        <td className="px-gutter-sm py-1.5 border-r border-light-outline-variant">{statusPill(r.status)}</td>
                        <td className="px-gutter-sm py-1.5 font-mono text-mono-sm text-light-on-surface-variant border-r border-light-outline-variant">{r.lock}</td>
                        <td className="px-gutter-md py-1.5 font-body text-body-sm text-light-on-surface border-r border-light-outline-variant">{r.notes}</td>
                        <td className="px-gutter-sm py-1.5 text-right">
                          <div className="inline-flex items-center gap-gutter-xs">
                            <a href="#" className="px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant bg-light-surface font-label text-label-sm text-light-primary hover:bg-light-surface-container">BOM</a>
                            {r.canRelease && (
                              <button
                                type="button"
                                onClick={() => handleRelease(r.rev)}
                                className="px-gutter-sm py-0.5 rounded-sm bg-status-released-container text-on-status-released-container font-label text-label-sm hover:opacity-90"
                              >
                                Release
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabPanel>

            <TabPanel id="whereused" activeTab={activeTab} className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-1">
                <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Where Used — Parent Assemblies</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">{data.whereUsed.length} Parent{data.whereUsed.length > 1 ? 's' : ''}</span>
              </div>
              <div className="border border-light-outline-variant rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container border-b border-light-outline-variant">
                    <tr>
                      <th className="px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Parent Assembly</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Rev</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant border-r border-light-outline-variant">Status</th>
                      <th className="px-gutter-sm py-1.5 font-label text-label-sm text-light-on-surface-variant text-right">Qty Used</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {data.whereUsed.map((w) => (
                      <tr key={w.partId} className="hover:bg-light-surface-container-low">
                        <td className="px-gutter-md py-1.5 border-r border-light-outline-variant">
                          <div className={`flex items-center gap-gutter-xs ${w.level > 0 ? 'pl-6' : ''}`}>
                            <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                              {w.level > 0 ? 'subdirectory_arrow_right' : 'deployed_code'}
                            </span>
                            <span className="font-mono text-mono-sm text-light-primary">{w.partId}</span>
                            <span className="font-body text-body-sm text-light-on-surface">{w.name}</span>
                          </div>
                        </td>
                        <td className="px-gutter-sm py-1.5 font-mono text-mono-sm text-light-on-surface border-r border-light-outline-variant">{w.rev}</td>
                        <td className="px-gutter-sm py-1.5 border-r border-light-outline-variant">{statusPill(w.status)}</td>
                        <td className="px-gutter-sm py-1.5 font-mono text-mono-sm text-right tabular-nums">{w.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabPanel>

            <TabPanel id="history" activeTab={activeTab} className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Audit &amp; Workflow History</h2>
              <div className="border border-light-outline-variant rounded-sm divide-y divide-light-outline-variant text-body-sm">
                {data.history.map((h, idx) => (
                  <div key={idx} className="px-gutter-md py-2 flex justify-between">
                    <span className="text-light-on-surface">{h.event}</span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">{h.time}</span>
                  </div>
                ))}
                {data.history.length === 0 && (
                  <div className="px-gutter-md py-4 text-center text-light-on-surface-variant">No history events.</div>
                )}
              </div>
            </TabPanel>
          </div>
        </div>
      </div>

    </div>
  );
};
