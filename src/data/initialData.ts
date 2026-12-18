// Initial data for CorePLM application
import type { BOMRow, CatalogItem, LockRow, DiffRow } from '../types';

export const initialBOMRows: BOMRow[] = [
  { id: 'r0', parent: null, level: 0, find: '0000', partId: 'ASM-4021', name: 'Planetary Gearbox Assembly', rev: 'Rev B', status: 'Working', qty: '1.00', hasChildren: true, expanded: true },
  { id: 'r1', parent: 'r0', level: 1, find: '0010', partId: 'MTR-1108', name: 'Brushless Stator Core 48V', rev: 'Rev C', status: 'Released', qty: '1.00', hasChildren: true, expanded: true },
  { id: 'r1a', parent: 'r1', level: 2, find: '0011', partId: 'WND-041', name: 'Copper Stator Winding', rev: 'Rev B', status: 'Released', qty: '1.00', hasChildren: false, expanded: false },
  { id: 'r1b', parent: 'r1', level: 2, find: '0012', partId: 'LAM-019', name: 'Silicon Steel Laminations', rev: 'Rev A', status: 'Released', qty: '24.00', hasChildren: false, expanded: false },
  { id: 'r2', parent: 'r0', level: 1, find: '0020', partId: 'HSG-204', name: 'CNC Aluminum Housing', rev: 'Rev A', status: 'Working', qty: '1.00', hasChildren: false, expanded: false },
  { id: 'r3', parent: 'r0', level: 1, find: '0030', partId: 'GR-501', name: 'Sun & Planet Gear Set', rev: 'Rev B', status: 'Working', qty: '1.00', hasChildren: true, expanded: true },
  { id: 'r3a', parent: 'r3', level: 2, find: '0031', partId: 'SHF-310', name: 'Hardened Output Shaft', rev: 'Rev B', status: 'Released', qty: '1.00', hasChildren: false, expanded: false },
  { id: 'r3b', parent: 'r3', level: 2, find: '0032', partId: 'BRG-088', name: 'Angular Contact Bearing Set', rev: 'Rev A', status: 'Released', qty: '2.00', hasChildren: false, expanded: false },
  { id: 'r4', parent: 'r0', level: 1, find: '0040', partId: 'FST-902', name: 'M5 Socket Head Cap Screw', rev: 'Rev A', status: 'Released', qty: '8.00', hasChildren: false, expanded: false },
];

export const initialCatalogItems: CatalogItem[] = [
  { id: 'ASM-4021', name: 'Planetary Gearbox Assembly', type: 'Assembly', rev: 'Rev B', status: 'Working', ver: 'v14', checkout: 'Checked Out (You)', owner: 'Aarav Mehta', modified: '2026-12-16', created: '2026-09-12', desc: '4:1 reduction planetary actuator stage with integrated 48V brushless stator and sealed output shaft.' },
  { id: 'MTR-1108', name: 'Brushless Stator Core 48V', type: 'Electrical', rev: 'Rev C', status: 'Released', ver: 'v9', checkout: 'Available', owner: 'Priya Nair', modified: '2026-12-10', created: '2026-07-03', desc: 'High-slot-fill copper winding stator assembly rated for continuous 18 Nm torque.' },
  { id: 'HSG-204', name: 'CNC Aluminum Housing', type: 'Component', rev: 'Rev A', status: 'Working', ver: 'v6', checkout: 'Locked (R. Verma)', owner: 'Rohan Verma', modified: '2026-12-15', created: '2026-10-19', desc: '6061-T6 billet aluminum housing with anodized thermal dissipation fins.' },
  { id: 'SHF-310', name: 'Hardened Output Shaft', type: 'Component', rev: 'Rev B', status: 'Released', ver: 'v11', checkout: 'Available', owner: 'Aarav Mehta', modified: '2026-11-28', created: '2026-08-14', desc: '4340 alloy steel splined output shaft, induction hardened to 58 HRC.' },
  { id: 'BRG-088', name: 'Angular Contact Bearing Set', type: 'Component', rev: 'Rev A', status: 'Released', ver: 'v4', checkout: 'Available', owner: 'Priya Nair', modified: '2026-11-05', created: '2026-06-21', desc: 'Matched duplex pair 7006C angular contact bearings with ceramic balls.' },
  { id: 'SNS-012', name: 'Legacy Hall-Effect Encoder', type: 'Electrical', rev: 'Rev A', status: 'Obsolete', ver: 'v3', checkout: 'Read-Only', owner: 'Rohan Verma', modified: '2026-10-02', created: '2026-03-11', desc: 'Superseded by 14-bit magnetic encoder in Rev B drivetrain architecture.' },
];

export const initialLockRows: LockRow[] = [
  { id: 'ASM-4021', name: 'Planetary Gearbox Assembly', rev: 'Rev B', status: 'Working', ver: 14, holder: 'Aarav Mehta (You)', locked: true, own: true },
  { id: 'HSG-204', name: 'CNC Aluminum Housing', rev: 'Rev A', status: 'Working', ver: 6, holder: 'Rohan Verma', locked: true, own: false },
  { id: 'MTR-1108', name: 'Brushless Stator Core 48V', rev: 'Rev C', status: 'Released', ver: 9, holder: 'Available', locked: false, own: false },
  { id: 'SNS-012', name: 'Legacy Hall-Effect Encoder', rev: 'Rev A', status: 'Obsolete', ver: 3, holder: 'Read-Only', locked: false, own: false },
];

export const initialDiffRows: DiffRow[] = [
  { diff: 'Unchanged', find: '0010', partId: 'MTR-1108', name: 'Brushless Stator Core 48V', qtyA: '1.00', qtyB: '1.00', status: 'Released' },
  { diff: 'Unchanged', find: '0020', partId: 'HSG-204', name: 'CNC Aluminum Housing', qtyA: '1.00', qtyB: '1.00', status: 'Working' },
  { diff: 'Changed', find: '0032', partId: 'BRG-088', name: 'Angular Contact Bearing Set', qtyA: '1.00', qtyB: '2.00', status: 'Released' },
  { diff: 'Added', find: '0030', partId: 'GR-501', name: 'Sun & Planet Gear Set', qtyA: '—', qtyB: '1.00', status: 'Working' },
  { diff: 'Removed', find: '0035', partId: 'SNS-012', name: 'Legacy Hall-Effect Encoder', qtyA: '1.00', qtyB: '—', status: 'Obsolete' },
  { diff: 'Unchanged', find: '0040', partId: 'FST-902', name: 'M5 Socket Head Cap Screw', qtyA: '8.00', qtyB: '8.00', status: 'Released' },
];

export const initialRevisionEntries = [
  { rev: 'Rev B', status: 'Working' as const, source: 'Copied from Rev A' },
  { rev: 'Rev A', status: 'Released' as const, source: 'Initial Baseline' },
];

export const initialWhereUsedEntries = [
  { parentAssembly: 'DRV-9000', rev: 'Rev A', qty: '1.00' },
];