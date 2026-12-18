// Item Catalog View
import React, { useState, useCallback } from 'react';
import type { CatalogItem, LifecycleStatus } from '../types';
import { 
  Header, IconRail, CommandStrip,
  ItemCatalog, ItemInspector,
  FormModal, Input
} from '../components';
import { initialCatalogItems } from '../data/initialData';

export const ItemCatalogView: React.FC = () => {
  // Catalog State
  const [catalogItems, setCatalogItems] = useState<CatalogItem[]>(initialCatalogItems);
  const [selectedId, setSelectedId] = useState<string>('ASM-4021');
  const [filter, setFilter] = useState<'All' | 'Working' | 'Released' | 'Obsolete'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [showItemModal, setShowItemModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [itemFormData, setItemFormData] = useState({ id: '', name: '', status: 'Working' as LifecycleStatus });

  // Computed
  const selectedItem = catalogItems.find(i => i.id === selectedId) || catalogItems[0];

  // Handlers
  const handleSelect = useCallback((itemId: string) => {
    setSelectedId(itemId);
  }, []);

  const handleFilterChange = useCallback((f: 'All' | 'Working' | 'Released' | 'Obsolete') => {
    setFilter(f);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const openItemModal = useCallback((editMode: boolean) => {
    setIsEditMode(editMode);
    const cur = selectedItem;
    if (editMode) {
      setItemFormData({ id: cur.id, name: cur.name, status: cur.status });
    } else {
      setItemFormData({ id: '', name: '', status: 'Working' });
    }
    setShowItemModal(true);
  }, [selectedItem]);

  const handleItemSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const { id, name, status } = itemFormData;
    
    if (isEditMode) {
      setCatalogItems(prev => prev.map(item => 
        item.id === selectedId ? { ...item, name, status } : item
      ));
    } else {
      const newItem: CatalogItem = {
        id: id.toUpperCase(),
        name,
        type: 'Assembly',
        rev: 'Rev A',
        status,
        ver: 'v1',
        checkout: 'Available',
        owner: 'Aarav Mehta',
        modified: new Date().toISOString().slice(0, 10),
        created: new Date().toISOString().slice(0, 10),
        desc: 'New engineering item.',
      };
      setCatalogItems(prev => [newItem, ...prev]);
      setSelectedId(id.toUpperCase());
    }
    
    setShowItemModal(false);
    setItemFormData({ id: '', name: '', status: 'Working' });
  }, [isEditMode, itemFormData, selectedId]);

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
    { icon: 'add_box', label: 'New', onClick: () => openItemModal(false), variant: 'primary' as const },
    { icon: 'edit_square', label: 'Edit', onClick: () => openItemModal(true) },
    { icon: 'account_tree', label: 'BOM', onClick: () => window.location.href = '/bom', variant: 'secondary' as const },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <Header
        title="Engineering Item Catalog"
        subtitle="COREPLM"
        breadcrumb={['Engineering', 'Item Catalog']}
        onSearch={handleSearchChange}
      />

      <div className="flex-1 flex min-h-0">
        <IconRail items={railItems} bottomItems={bottomRailItems} />

        <div className="flex-1 min-w-0 flex flex-col">
          <ItemCatalog
            items={catalogItems}
            selectedId={selectedId}
            onSelect={handleSelect}
            onEdit={(itemId) => { setSelectedId(itemId); openItemModal(true); }}
            filter={filter}
            onFilterChange={handleFilterChange}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onCreate={() => openItemModal(false)}
          />

          <ItemInspector
            item={selectedItem}
            onOpenBOM={() => window.location.href = '/bom'}
          />
        </div>

        <CommandStrip items={commandItems} />
      </div>

      {/* Create/Edit Item Modal */}
      <FormModal
        isOpen={showItemModal}
        onClose={() => setShowItemModal(false)}
        title={isEditMode ? `Update ${selectedItem.id}` : 'Create Item'}
        onSubmit={handleItemSubmit}
        submitLabel="Save Item"
        size="md"
      >
        <Input
          label="Item ID"
          value={itemFormData.id}
          onChange={(e) => setItemFormData({ ...itemFormData, id: e.target.value.toUpperCase() })}
          placeholder="e.g. ASM-4090"
          required
          disabled={isEditMode}
        />
        <Input
          label="Item Name"
          value={itemFormData.name}
          onChange={(e) => setItemFormData({ ...itemFormData, name: e.target.value })}
          placeholder="e.g. Harmonic Drive Actuator"
          required
        />
        <select
          value={itemFormData.status}
          onChange={(e) => setItemFormData({ ...itemFormData, status: e.target.value as LifecycleStatus })}
          className="px-gutter-sm py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface font-body text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
        >
          <option value="Working">Working</option>
          <option value="Released">Released</option>
          <option value="Obsolete">Obsolete</option>
        </select>
      </FormModal>
    </div>
  );
};