import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Headphones,
  PlaySquare,
  ClipboardList,
  CheckCircle2,
  Circle,
  ArrowRight,
  Infinity as InfinityIcon,
  Feather,
  Trash2,
  Plus,
  Lock,
  Edit3,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  ProgressBar,
  VisibilityPill,
  Modal,
  EmptyState,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import type { PathwayItem, ReflectionVisibility } from '../../types';
import { formatShortDate } from '../../lib/mediaEmbeds';

export const PathwaysPage: React.FC = () => {
  const { state, currentUser } = useStore();
  const memberId = currentUser?.id ?? '';

  const visiblePathways = state.pathways
    .filter((p) => p.isActive && (p.assignToAll || p.assignedMemberIds.includes(memberId)))
    .sort((a, b) => a.order - b.order);

  const isDone = (item: PathwayItem) => {
    if (item.itemType === 'book') {
      const b = state.books.find((x) => x.id === item.itemRefId);
      return !!b && b.chapters.length > 0 && b.chapters.every((ch) =>
        state.progress.some((p) => p.memberId === memberId && p.itemType === 'chapter' && p.itemId === ch.id && p.status === 'completed')
      );
    }
    return state.progress.some(
      (p) => p.memberId === memberId && p.itemType === item.itemType && p.itemId === item.itemRefId && p.status === 'completed'
    );
  };

  const resolveItem = (item: PathwayItem) => {
    if (item.itemType === 'book') {
      const b = state.books.find((x) => x.id === item.itemRefId);
      return b ? { title: b.title, label: 'Book', icon: BookOpen, to: `/portal/books/${b.id}` } : null;
    }
    if (item.itemType === 'spotify') {
      const t = state.teachings.find((x) => x.id === item.itemRefId);
      return t ? { title: t.title, label: 'Spotify Teaching', icon: Headphones, to: '/portal/spotify' } : null;
    }
    if (item.itemType === 'youtube') {
      const t = state.teachings.find((x) => x.id === item.itemRefId);
      return t ? { title: t.title, label: 'YouTube Teaching', icon: PlaySquare, to: '/portal/youtube' } : null;
    }
    if (item.itemType === 'assignment') {
      const a = state.assignments.find((x) => x.id === item.itemRefId);
      return a ? { title: a.title, label: 'Assignment', icon: ClipboardList, to: '/portal/assignments' } : null;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Learning Pathways</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Founder-curated sequences combining books, Spotify audio teachings, YouTube videos, and assignments.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-[#7C8D74]/25 bg-[#E6EBE3]/60 px-4 py-3 text-xs text-[#3F5239]">
        <InfinityIcon className="h-4 w-4 shrink-0" />
        <p>
          <strong>Remember:</strong> Completing all items in a pathway marks you up-to-date — it never graduates you or ends your membership.
        </p>
      </div>

      <div className="space-y-6">
        {visiblePathways.map((pathway) => {
          const sorted = [...pathway.items].sort((a, b) => a.order - b.order);
          const doneCount = sorted.filter(isDone).length;
          const pct = sorted.length ? (doneCount / sorted.length) * 100 : 0;

          return (
            <section key={pathway.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <Badge tone="gold">Pathway {pathway.order}</Badge>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#14243A]">
                    {pathway.title}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-[#525F70]">{pathway.description}</p>
                </div>
                <div className="min-w-[140px] text-left sm:text-right">
                  <p className="text-xs font-semibold text-[#14243A]">
                    {doneCount} / {sorted.length} completed
                  </p>
                  <div className="mt-2">
                    <ProgressBar value={pct} tone="sage" />
                  </div>
                </div>
              </div>

              <div className="mt-6 divide-y divide-[#14243A]/8 rounded-xl border border-[#14243A]/8">
                {sorted.map((item, idx) => {
                  const meta = resolveItem(item);
                  if (!meta) return null;
                  const done = isDone(item);
                  const Icon = meta.icon;
                  return (
                    <Link
                      key={item.id}
                      to={meta.to}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-[#FAF8F4]"
                    >
                      <div className="flex items-center gap-3">
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6F8268]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[#14243A]/25" />
                        )}
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14243A]/5 text-[#14243A]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#14243A]">
                            {idx + 1}. {meta.title}
                          </p>
                          <p className="text-[11px] text-[#6C7888]">{meta.label}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge tone={item.isRequired ? 'navy' : 'neutral'}>
                          {item.isRequired ? 'Required' : 'Optional'}
                        </Badge>
                        <ArrowRight className="h-4 w-4 text-[#7B8797]" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export const AssignmentsPage: React.FC = () => {
  const { state, currentUser, submitAssignment } = useStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');
  const [fileName, setFileName] = useState('');

  const assignments = state.assignments.filter((a) => a.status === 'published');
  const activeAssignment = assignments.find((a) => a.id === activeId);

  const handleOpen = (assignmentId: string) => {
    const existing = state.submissions.find(
      (s) => s.assignmentId === assignmentId && s.memberId === currentUser?.id
    );
    setResponseText(existing?.responseText ?? '');
    setFileName(existing?.fileName ?? '');
    setActiveId(assignmentId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeId || !responseText.trim()) return;
    submitAssignment(activeId, responseText.trim(), fileName || undefined);
    setActiveId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Assignments</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Practical tasks and application exercises linked to your learning. Submit responses and review founder feedback here.
        </p>
      </div>

      <div className="space-y-4">
        {assignments.map((asg) => {
          const sub = state.submissions.find(
            (s) => s.assignmentId === asg.id && s.memberId === currentUser?.id
          );
          return (
            <div key={asg.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {asg.linkedContentLabel && <Badge tone="gold">{asg.linkedContentLabel}</Badge>}
                    <Badge tone={sub ? (sub.status === 'reviewed' ? 'sage' : 'navy') : 'neutral'}>
                      {sub ? `Status: ${sub.status.replace('_', ' ')}` : 'Not started'}
                    </Badge>
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-bold text-[#14243A]">
                    {asg.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpen(asg.id)}
                  className={sub ? secondaryBtnClass : primaryBtnClass}
                >
                  {sub ? 'View / Update Submission' : 'Submit Response'}
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#525F70]">{asg.instructions}</p>

              {sub?.founderFeedback && (
                <div className="mt-4 rounded-xl border border-[#7C8D74]/30 bg-[#E6EBE3]/60 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#3F5239]">
                    Founder Feedback · {formatShortDate(sub.reviewedAt)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2F402A]">
                    {sub.founderFeedback}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Modal
        open={!!activeAssignment}
        onClose={() => setActiveId(null)}
        title={activeAssignment?.title ?? 'Assignment'}
        subtitle="Submissions are visible only to you and authorised administrators."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="rounded-xl bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#4C596A]">
            {activeAssignment?.instructions}
          </p>
          <div>
            <label className={labelClass}>Your Written Response</label>
            <textarea
              required
              rows={6}
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Write your practical reflection or response..."
              className={inputClass}
            />
          </div>
          {activeAssignment?.submissionType !== 'text' && (
            <div>
              <label className={labelClass}>Attach File Reference (Optional)</label>
              <input
                type="file"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                className="block w-full text-xs text-[#525F70] file:mr-3 file:rounded-lg file:border-0 file:bg-[#14243A]/10 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#14243A]"
              />
              {fileName && <p className="mt-1 text-[11px] text-[#6C7888]">Attached: {fileName}</p>}
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setActiveId(null)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Submit Assignment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export const ReflectionsPage: React.FC = () => {
  const { state, currentUser, saveReflection, deleteReflection } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>();
  const [content, setContent] = useState('');
  const [linkedTitle, setLinkedTitle] = useState('General Learning Reflection');
  const [visibility, setVisibility] = useState<ReflectionVisibility>(
    state.settings.defaultReflectionVisibility
  );

  const myReflections = state.reflections.filter((r) => r.memberId === currentUser?.id);

  const openNewModal = () => {
    setEditingId(undefined);
    setLinkedTitle('General Learning Reflection');
    setContent('');
    setVisibility(state.settings.defaultReflectionVisibility);
    setModalOpen(true);
  };

  const openEditModal = (r: (typeof myReflections)[number]) => {
    setEditingId(r.id);
    setLinkedTitle(r.linkedTitle ?? 'General Learning Reflection');
    setContent(r.content);
    setVisibility(r.visibility);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    saveReflection({
      id: editingId,
      linkedType: 'general',
      linkedTitle: linkedTitle.trim() || 'General Learning Reflection',
      content: content.trim(),
      visibility,
    });
    setEditingId(undefined);
    setContent('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Reflection Journal</h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Your private space to process books, audio teachings, video teachings, and life lessons.
          </p>
        </div>
        <button type="button" onClick={openNewModal} className={primaryBtnClass}>
          <Plus className="h-4 w-4" /> New Reflection
        </button>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-[#14243A]/10 bg-white px-4 py-3 text-xs text-[#4C596A]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14243A]" />
        <p>
          <strong>Strict Privacy:</strong> Entries marked <em>Private to me</em> are never visible to other members or even the founder/admin dashboard. Change visibility explicitly if you want founder review.
        </p>
      </div>

      {myReflections.length === 0 ? (
        <EmptyState
          icon={<Feather className="h-5 w-5" />}
          title="Your reflection journal is ready"
          description="Write a personal note tied to your current season or open any book/teaching to reflect directly."
          action={<button type="button" onClick={openNewModal} className={primaryBtnClass}>Write First Reflection</button>}
        />
      ) : (
        <div className="space-y-4">
          {myReflections.map((r) => (
            <article key={r.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <VisibilityPill visibility={r.visibility} />
                  <span className="text-xs font-medium text-[#6C7888]">
                    {r.linkedTitle || 'General Reflection'} · {formatShortDate(r.createdAt)}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(r)}
                    className="rounded-lg p-1.5 text-[#7B8797] transition hover:bg-[#FAF8F4] hover:text-[#14243A]"
                    aria-label="Edit reflection"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReflection(r.id)}
                    className="rounded-lg p-1.5 text-[#7B8797] transition hover:bg-rose-50 hover:text-rose-700"
                    aria-label="Delete reflection"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {r.prompt && (
                <p className="mt-3 text-xs italic text-[#7B8797]">Prompt: {r.prompt}</p>
              )}
              <p className="mt-2.5 whitespace-pre-wrap text-[15px] leading-relaxed text-[#2C3A4D]">
                {r.content}
              </p>
              {r.founderFeedback && (
                <div className="mt-4 rounded-xl border border-[#7C8D74]/30 bg-[#E6EBE3]/60 p-4 text-xs text-[#2F402A]">
                  <p className="font-bold uppercase tracking-wider text-[#3F5239]">Founder Response</p>
                  <p className="mt-1 text-sm">{r.founderFeedback}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Journal Reflection' : 'New Journal Reflection'}
        subtitle="Choose who can see this reflection before saving."
      >
        <form onSubmit={handleSave} className="space-y-4">
          {!editingId && (
            <div>
              <label className={labelClass}>Topic or Linked Material</label>
              <input
                value={linkedTitle}
                onChange={(e) => setLinkedTitle(e.target.value)}
                className={inputClass}
              />
            </div>
          )}
          <div>
            <label className={labelClass}>Reflection</label>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write honestly..."
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Visibility</label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as ReflectionVisibility)}
              className={inputClass}
            >
              <option value="private">Private to me only</option>
              <option value="visible_to_founder">Visible to founder</option>
              <option value="submitted_for_review">Submit for founder review</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>
              {editingId ? 'Update Reflection' : 'Save Entry'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
