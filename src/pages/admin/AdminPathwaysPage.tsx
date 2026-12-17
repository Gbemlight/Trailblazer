import React, { useState } from 'react';
import {
  Plus,
  ArrowUp,
  ArrowDown,
  Trash2,
  BookOpen,
  Headphones,
  PlaySquare,
  ClipboardList,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  Modal,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import type { PathwayItemType } from '../../types';

export const AdminPathwaysPage: React.FC = () => {
  const {
    state,
    savePathway,
    togglePathwayAudience,
    togglePathwayMember,
    reorderPathwayItem,
    togglePathwayItemRequired,
    removePathwayItem,
    addPathwayItem,
  } = useStore();

  const members = state.users.filter((u) => u.role === 'member');

  const [newPathwayModal, setNewPathwayModal] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [catId, setCatId] = useState(state.categories[0]?.id ?? '');
  const [assignAll, setAssignAll] = useState(true);

  const [addItemModal, setAddItemModal] = useState<string | null>(null);
  const [itemType, setItemType] = useState<PathwayItemType>('book');
  const [itemRefId, setItemRefId] = useState('');
  const [isRequired, setIsRequired] = useState(true);

  const getOptionsForType = (type: PathwayItemType) => {
    if (type === 'book') return state.books.map((b) => ({ id: b.id, label: b.title }));
    if (type === 'spotify') return state.teachings.filter((t) => t.type === 'spotify').map((t) => ({ id: t.id, label: t.title }));
    if (type === 'youtube') return state.teachings.filter((t) => t.type === 'youtube').map((t) => ({ id: t.id, label: t.title }));
    if (type === 'assignment') return state.assignments.map((a) => ({ id: a.id, label: a.title }));
    return [];
  };

  const resolveLabel = (type: PathwayItemType, refId: string) => {
    if (type === 'book') return { text: state.books.find((b) => b.id === refId)?.title ?? refId, icon: BookOpen };
    if (type === 'spotify') return { text: state.teachings.find((t) => t.id === refId)?.title ?? refId, icon: Headphones };
    if (type === 'youtube') return { text: state.teachings.find((t) => t.id === refId)?.title ?? refId, icon: PlaySquare };
    return { text: state.assignments.find((a) => a.id === refId)?.title ?? refId, icon: ClipboardList };
  };

  const handleCreatePathway = (e: React.FormEvent) => {
    e.preventDefault();
    savePathway({
      title,
      description: desc,
      categoryId: catId,
      isActive: true,
      assignToAll: assignAll,
      assignedMemberIds: [],
      items: [],
    });
    setTitle('');
    setDesc('');
    setNewPathwayModal(false);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addItemModal) return;
    const options = getOptionsForType(itemType);
    const chosenId = itemRefId || options[0]?.id;
    if (!chosenId) return;
    addPathwayItem(addItemModal, itemType, chosenId, isRequired);
    setAddItemModal(null);
    setItemRefId('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Pathway Builder
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Combine books, Spotify episodes, YouTube videos, and assignments into ordered sequences.
          </p>
        </div>
        <button type="button" onClick={() => setNewPathwayModal(true)} className={primaryBtnClass}>
          <Plus className="h-4 w-4" /> Create Pathway
        </button>
      </div>

      <div className="space-y-5">
        {state.pathways.map((pathway) => {
          const sorted = [...pathway.items].sort((a, b) => a.order - b.order);
          return (
            <section key={pathway.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="gold">Pathway {pathway.order}</Badge>
                    <button
                      type="button"
                      onClick={() => togglePathwayAudience(pathway.id, !pathway.assignToAll)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 transition ${
                        pathway.assignToAll
                          ? 'bg-[#E6EBE3] text-[#3F5239] ring-[#7C8D74]/25'
                          : 'bg-[#14243A]/10 text-[#14243A] ring-[#14243A]/15'
                      }`}
                    >
                      {pathway.assignToAll
                        ? 'All active members (click to restrict)'
                        : `Selected members (${pathway.assignedMemberIds.length})`}
                    </button>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#14243A]">{pathway.title}</h2>
                  <p className="mt-1 max-w-2xl text-xs text-[#525F70]">{pathway.description}</p>
                  {!pathway.assignToAll && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {members.map((m) => {
                        const assigned = pathway.assignedMemberIds.includes(m.id);
                        return (
                          <label
                            key={m.id}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                              assigned
                                ? 'border-[#14243A] bg-[#14243A] text-white'
                                : 'border-[#14243A]/15 bg-[#FAF8F4] text-[#4C596A]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={assigned}
                              onChange={() => togglePathwayMember(pathway.id, m.id)}
                              className="sr-only"
                            />
                            {m.fullName}
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAddItemModal(pathway.id);
                    setItemType('book');
                    setItemRefId(state.books[0]?.id ?? '');
                  }}
                  className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                >
                  <Plus className="h-3.5 w-3.5" /> Add Item
                </button>
              </div>

              <div className="mt-5 divide-y divide-[#14243A]/8 rounded-xl border border-[#14243A]/8">
                {sorted.length === 0 ? (
                  <p className="p-4 text-xs text-[#6C7888]">No items in this pathway yet.</p>
                ) : (
                  sorted.map((it, idx) => {
                    const meta = resolveLabel(it.itemType, it.itemRefId);
                    const Icon = meta.icon;
                    return (
                      <div key={it.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="w-5 text-xs font-bold text-[#7B8797]">{idx + 1}.</span>
                          <Icon className="h-4 w-4 text-[#A67F43]" />
                          <div>
                            <p className="text-sm font-semibold text-[#14243A]">{meta.text}</p>
                            <p className="text-[11px] uppercase tracking-wider text-[#7B8797]">{it.itemType}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => togglePathwayItemRequired(pathway.id, it.id)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                              it.isRequired ? 'bg-[#14243A] text-white' : 'bg-[#14243A]/8 text-[#525F70]'
                            }`}
                          >
                            {it.isRequired ? 'Required' : 'Optional'}
                          </button>
                          <button
                            type="button"
                            onClick={() => reorderPathwayItem(pathway.id, it.id, 'up')}
                            disabled={idx === 0}
                            className="rounded-lg p-1.5 text-[#525F70] hover:bg-[#FAF8F4] disabled:opacity-30"
                            aria-label="Move up"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => reorderPathwayItem(pathway.id, it.id, 'down')}
                            disabled={idx === sorted.length - 1}
                            className="rounded-lg p-1.5 text-[#525F70] hover:bg-[#FAF8F4] disabled:opacity-30"
                            aria-label="Move down"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removePathwayItem(pathway.id, it.id)}
                            className="rounded-lg p-1.5 text-[#7B8797] hover:bg-rose-50 hover:text-rose-700"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Create Pathway Modal */}
      <Modal open={newPathwayModal} onClose={() => setNewPathwayModal(false)} title="Create Learning Pathway">
        <form onSubmit={handleCreatePathway} className="space-y-4">
          <div>
            <label className={labelClass}>Pathway Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea required rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <select value={catId} onChange={(e) => setCatId(e.target.value)} className={inputClass}>
              {state.categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#14243A]">
            <input type="checkbox" checked={assignAll} onChange={(e) => setAssignAll(e.target.checked)} />
            Assign automatically to all active members
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setNewPathwayModal(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Create Pathway</button>
          </div>
        </form>
      </Modal>

      {/* Add Item Modal */}
      <Modal open={!!addItemModal} onClose={() => setAddItemModal(null)} title="Add Content Item to Pathway">
        <form onSubmit={handleAddItem} className="space-y-4">
          <div>
            <label className={labelClass}>Content Type</label>
            <select
              value={itemType}
              onChange={(e) => {
                const next = e.target.value as PathwayItemType;
                setItemType(next);
                setItemRefId(getOptionsForType(next)[0]?.id ?? '');
              }}
              className={inputClass}
            >
              <option value="book">Book</option>
              <option value="spotify">Spotify Teaching</option>
              <option value="youtube">YouTube Teaching</option>
              <option value="assignment">Assignment</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Select Item</label>
            <select value={itemRefId} onChange={(e) => setItemRefId(e.target.value)} className={inputClass}>
              {getOptionsForType(itemType).map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#14243A]">
            <input type="checkbox" checked={isRequired} onChange={(e) => setIsRequired(e.target.checked)} />
            Mark as Required
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddItemModal(null)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Add to Pathway</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
