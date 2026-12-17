import React, { useState } from 'react';
import { BookOpen, Headphones, PlaySquare, Plus, Trash2, Edit3, FileText } from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  Modal,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import type { Book, CompletionRequirement, ResourceItem, Teaching, TeachingType } from '../../types';

export const AdminContentPage: React.FC = () => {
  const {
    state,
    saveBook,
    setBookStatus,
    addBookChapter,
    deleteBookChapter,
    saveTeaching,
    setTeachingStatus,
    saveResource,
    setResourceStatus,
  } = useStore();

  const [tab, setTab] = useState<'books' | 'spotify' | 'youtube' | 'resources'>('books');

  // Resource Modal State
  const [resModal, setResModal] = useState(false);
  const [editingResId, setEditingResId] = useState<string | undefined>();
  const [resTitle, setResTitle] = useState('');
  const [resDesc, setResDesc] = useState('');
  const [resCat, setResCat] = useState(state.categories[0]?.id ?? '');
  const [resFileType, setResFileType] = useState('PDF');
  const [resDownload, setResDownload] = useState(true);

  const openResModal = (item?: ResourceItem) => {
    setEditingResId(item?.id);
    setResTitle(item?.title ?? '');
    setResDesc(item?.description ?? '');
    setResCat(item?.categoryId ?? state.categories[0]?.id ?? '');
    setResFileType(item?.fileType ?? 'PDF');
    setResDownload(item?.allowDownload ?? true);
    setResModal(true);
  };

  const handleSaveResource = (e: React.FormEvent) => {
    e.preventDefault();
    saveResource({
      id: editingResId,
      title: resTitle,
      description: resDesc,
      categoryId: resCat,
      fileType: resFileType,
      allowDownload: resDownload,
      status: 'published',
    });
    setResModal(false);
  };

  // Book Modal State
  const [bookModal, setBookModal] = useState(false);
  const [editingBookId, setEditingBookId] = useState<string | undefined>();
  const [bookTitle, setBookTitle] = useState('');
  const [bookSubtitle, setBookSubtitle] = useState('');
  const [bookDesc, setBookDesc] = useState('');
  const [bookCat, setBookCat] = useState(state.categories[0]?.id ?? '');
  const [bookAccent, setBookAccent] = useState<Book['coverAccent']>('navy');
  const [bookDownload, setBookDownload] = useState(false);

  // Chapter Modal State
  const [chapterBookId, setChapterBookId] = useState<string | null>(null);
  const [chTitle, setChTitle] = useState('');
  const [chSummary, setChSummary] = useState('');
  const [chPreview, setChPreview] = useState('');
  const [chPrompt, setChPrompt] = useState('');

  // Teaching Modal State
  const [teachingModal, setTeachingModal] = useState<TeachingType | null>(null);
  const [editingTeachingId, setEditingTeachingId] = useState<string | undefined>();
  const [tTitle, setTTitle] = useState('');
  const [tUrl, setTUrl] = useState('');
  const [tDesc, setTDesc] = useState('');
  const [tCat, setTCat] = useState(state.categories[0]?.id ?? '');
  const [tPlaylist, setTPlaylist] = useState('');
  const [tDuration, setTDuration] = useState('');
  const [tNotes, setTNotes] = useState('');
  const [tPrompt, setTPrompt] = useState('');
  const [tReq, setTReq] = useState<CompletionRequirement>('confirmation_only');

  const openBookModal = (book?: Book) => {
    setEditingBookId(book?.id);
    setBookTitle(book?.title ?? '');
    setBookSubtitle(book?.subtitle ?? '');
    setBookDesc(book?.description ?? '');
    setBookCat(book?.categoryId ?? state.categories[0]?.id ?? '');
    setBookAccent(book?.coverAccent ?? 'navy');
    setBookDownload(book?.allowDownload ?? false);
    setBookModal(true);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    saveBook({
      id: editingBookId,
      title: bookTitle,
      subtitle: bookSubtitle,
      author: state.settings.founderName,
      description: bookDesc,
      categoryId: bookCat,
      coverAccent: bookAccent,
      coverNote: 'Provisional cover — replace with founder artwork',
      publicPreview: true,
      allowDownload: bookDownload,
      completionRequirement: 'reflection_required',
      status: 'published',
      copyrightNotice: `© ${state.settings.founderName}. All rights reserved.`,
    });
    setBookModal(false);
  };

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterBookId || !chTitle.trim()) return;
    addBookChapter(chapterBookId, {
      title: chTitle,
      summary: chSummary,
      contentPreview: chPreview || 'Controlled reading slot ready for approved chapter text/file.',
      reflectionPrompt: chPrompt || 'What stood out to you in this chapter?',
    });
    setChTitle('');
    setChSummary('');
    setChPreview('');
    setChPrompt('');
    setChapterBookId(null);
  };

  const openTeachingModal = (type: TeachingType, item?: Teaching) => {
    setTeachingModal(type);
    setEditingTeachingId(item?.id);
    setTTitle(item?.title ?? '');
    setTUrl(item?.url ?? '');
    setTDesc(item?.description ?? '');
    setTCat(item?.categoryId ?? state.categories[0]?.id ?? '');
    setTPlaylist(item?.playlistName ?? '');
    setTDuration(item?.durationLabel ?? '');
    setTNotes(item?.transcriptNotes ?? '');
    setTPrompt(item?.reflectionPrompt ?? '');
    setTReq(item?.completionRequirement ?? 'confirmation_only');
  };

  const handleSaveTeaching = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teachingModal) return;
    saveTeaching({
      id: editingTeachingId,
      type: teachingModal,
      title: tTitle,
      url: tUrl,
      description: tDesc,
      categoryId: tCat,
      playlistName: tPlaylist,
      durationLabel: tDuration,
      transcriptNotes: tNotes,
      reflectionPrompt: tPrompt,
      completionRequirement: tReq,
      status: 'published',
    });
    setTeachingModal(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Content Library
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Add, edit, publish, or archive books, chapters, Spotify episodes, and YouTube videos live — zero code changes required.
          </p>
        </div>
        {tab === 'books' ? (
          <button type="button" onClick={() => openBookModal()} className={primaryBtnClass}>
            <Plus className="h-4 w-4" /> Add Book
          </button>
        ) : tab === 'resources' ? (
          <button type="button" onClick={() => openResModal()} className={primaryBtnClass}>
            <Plus className="h-4 w-4" /> Add Resource
          </button>
        ) : (
          <button type="button" onClick={() => openTeachingModal(tab)} className={primaryBtnClass}>
            <Plus className="h-4 w-4" /> Add {tab === 'spotify' ? 'Spotify Episode' : 'YouTube Video'}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#14243A]/10 pb-3">
        {[
          { id: 'books' as const, label: `Books (${state.books.length})`, icon: BookOpen },
          { id: 'spotify' as const, label: `Spotify (${state.teachings.filter((t) => t.type === 'spotify').length})`, icon: Headphones },
          { id: 'youtube' as const, label: `YouTube (${state.teachings.filter((t) => t.type === 'youtube').length})`, icon: PlaySquare },
          { id: 'resources' as const, label: `Resources (${state.resources.length})`, icon: FileText },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              tab === id ? 'bg-[#14243A] text-white' : 'bg-white text-[#4C596A] ring-1 ring-[#14243A]/10 hover:bg-[#FAF8F4]'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* BOOKS TAB */}
      {tab === 'books' && (
        <div className="space-y-4">
          {state.books.map((book) => (
            <div key={book.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={book.status === 'published' ? 'sage' : 'neutral'}>{book.status}</Badge>
                    <Badge tone={book.allowDownload ? 'gold' : 'neutral'}>
                      {book.allowDownload ? 'Download enabled' : 'Online only'}
                    </Badge>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#14243A]">{book.title}</h2>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#525F70]">{book.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => openBookModal(book)} className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}>
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookStatus(book.id, book.status === 'published' ? 'archived' : 'published')}
                    className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                  >
                    {book.status === 'published' ? 'Archive' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChapterBookId(book.id)}
                    className={`${primaryBtnClass} px-3 py-1.5 text-xs`}
                  >
                    <Plus className="h-3.5 w-3.5" /> Chapter
                  </button>
                </div>
              </div>

              <div className="mt-4 divide-y divide-[#14243A]/6 rounded-xl bg-[#FAF8F4] px-4">
                {book.chapters.length === 0 ? (
                  <p className="py-3 text-xs text-[#6C7888]">No chapters yet. Click "+ Chapter" to add structure.</p>
                ) : (
                  book.chapters.map((ch) => (
                    <div key={ch.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                      <span className="font-medium text-[#14243A]">
                        {ch.order}. {ch.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteBookChapter(book.id, ch.id)}
                        className="text-[#7B8797] hover:text-rose-700"
                        aria-label="Delete chapter"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SPOTIFY / YOUTUBE TAB */}
      {(tab === 'spotify' || tab === 'youtube') && (
        <div className="space-y-4">
          {state.teachings
            .filter((t) => t.type === tab)
            .map((t) => (
              <div key={t.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={t.status === 'published' ? 'sage' : 'neutral'}>{t.status}</Badge>
                      <Badge tone={t.url ? (tab === 'spotify' ? 'spotify' : 'youtube') : 'amber'}>
                        {t.url ? 'Official Embed URL Connected' : 'URL Pending'}
                      </Badge>
                      {t.playlistName && <Badge tone="gold">{t.playlistName}</Badge>}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#14243A]">{t.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525F70]">{t.description}</p>
                    {t.url && (
                      <p className="mt-1.5 truncate text-[11px] font-medium text-[#A67F43]">{t.url}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openTeachingModal(tab, t)}
                      className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Edit / Set URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeachingStatus(t.id, t.status === 'published' ? 'archived' : 'published')}
                      className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                    >
                      {t.status === 'published' ? 'Archive' : 'Publish'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* RESOURCES TAB */}
      {tab === 'resources' && (
        <div className="space-y-4">
          {state.resources.map((res) => (
            <div key={res.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={res.status === 'published' ? 'sage' : 'neutral'}>{res.status}</Badge>
                    <Badge tone="neutral">{res.fileType}</Badge>
                    <Badge tone={res.allowDownload ? 'gold' : 'neutral'}>
                      {res.allowDownload ? 'Download enabled' : 'View only'}
                    </Badge>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#14243A]">{res.title}</h3>
                  <p className="mt-1 text-xs text-[#525F70]">{res.description}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => openResModal(res)} className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}>
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setResourceStatus(res.id, res.status === 'published' ? 'archived' : 'published')}
                    className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                  >
                    {res.status === 'published' ? 'Archive' : 'Publish'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Resource Modal */}
      <Modal
        open={resModal}
        onClose={() => setResModal(false)}
        title={editingResId ? 'Edit Resource' : 'Add Downloadable Resource'}
      >
        <form onSubmit={handleSaveResource} className="space-y-4">
          <div>
            <label className={labelClass}>Resource Title</label>
            <input required value={resTitle} onChange={(e) => setResTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea required rows={3} value={resDesc} onChange={(e) => setResDesc(e.target.value)} className={inputClass} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Category</label>
              <select value={resCat} onChange={(e) => setResCat(e.target.value)} className={inputClass}>
                {state.categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>File Format Label</label>
              <input value={resFileType} onChange={(e) => setResFileType(e.target.value)} placeholder="e.g., PDF Worksheet" className={inputClass} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#14243A]">
            <input type="checkbox" checked={resDownload} onChange={(e) => setResDownload(e.target.checked)} />
            Allow authenticated member download
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setResModal(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Resource</button>
          </div>
        </form>
      </Modal>

      {/* Book Modal */}
      <Modal
        open={bookModal}
        onClose={() => setBookModal(false)}
        title={editingBookId ? 'Edit Book' : 'Add New Book'}
        subtitle="Expanding catalogue — add as many books as needed."
      >
        <form onSubmit={handleSaveBook} className="space-y-4">
          <div>
            <label className={labelClass}>Title</label>
            <input required value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} className={inputClass} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Subtitle (Optional)</label>
              <input value={bookSubtitle} onChange={(e) => setBookSubtitle(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select value={bookCat} onChange={(e) => setBookCat(e.target.value)} className={inputClass}>
                {state.categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea required rows={3} value={bookDesc} onChange={(e) => setBookDesc(e.target.value)} className={inputClass} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Provisional Jacket Tone</label>
              <select value={bookAccent} onChange={(e) => setBookAccent(e.target.value as Book['coverAccent'])} className={inputClass}>
                <option value="navy">Deep Navy</option>
                <option value="gold">Warm Charcoal &amp; Gold</option>
                <option value="sage">Muted Sage</option>
                <option value="charcoal">Slate Charcoal</option>
              </select>
            </div>
            <label className="flex items-center gap-2 self-end pb-2.5 text-xs font-medium text-[#14243A]">
              <input type="checkbox" checked={bookDownload} onChange={(e) => setBookDownload(e.target.checked)} />
              Allow authenticated member downloads
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setBookModal(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Book</button>
          </div>
        </form>
      </Modal>

      {/* Chapter Modal */}
      <Modal
        open={!!chapterBookId}
        onClose={() => setChapterBookId(null)}
        title="Add Book Chapter / Letter"
      >
        <form onSubmit={handleAddChapter} className="space-y-4">
          <div>
            <label className={labelClass}>Chapter / Letter Title</label>
            <input required value={chTitle} onChange={(e) => setChTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Summary</label>
            <input value={chSummary} onChange={(e) => setChSummary(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Controlled Reader Text / Excerpt</label>
            <textarea rows={3} value={chPreview} onChange={(e) => setChPreview(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Reflection Prompt</label>
            <input value={chPrompt} onChange={(e) => setChPrompt(e.target.value)} className={inputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setChapterBookId(null)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Add Chapter</button>
          </div>
        </form>
      </Modal>

      {/* Teaching Modal */}
      <Modal
        open={!!teachingModal}
        onClose={() => setTeachingModal(null)}
        title={`${editingTeachingId ? 'Edit' : 'Add'} ${teachingModal === 'spotify' ? 'Spotify Audio' : 'YouTube Video'} Teaching`}
        subtitle="Paste any official Spotify or YouTube link — the Member Portal embeds it live."
      >
        <form onSubmit={handleSaveTeaching} className="space-y-4">
          <div>
            <label className={labelClass}>Title</label>
            <input required value={tTitle} onChange={(e) => setTTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>
              Official {teachingModal === 'spotify' ? 'Spotify Episode / Show / Playlist' : 'YouTube Video / Playlist'} URL
            </label>
            <input
              value={tUrl}
              onChange={(e) => setTUrl(e.target.value)}
              placeholder={
                teachingModal === 'spotify'
                  ? 'https://open.spotify.com/episode/...'
                  : 'https://www.youtube.com/watch?v=...'
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea required rows={3} value={tDesc} onChange={(e) => setTDesc(e.target.value)} className={inputClass} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Category</label>
              <select value={tCat} onChange={(e) => setTCat(e.target.value)} className={inputClass}>
                {state.categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Completion Requirement</label>
              <select value={tReq} onChange={(e) => setTReq(e.target.value as CompletionRequirement)} className={inputClass}>
                <option value="confirmation_only">Self-confirmation only</option>
                <option value="reflection_required">Confirmation + Reflection</option>
                <option value="assessment_required">Optional Check-In Quiz</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Playlist / Series Name</label>
              <input value={tPlaylist} onChange={(e) => setTPlaylist(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Duration Label (Optional)</label>
              <input value={tDuration} onChange={(e) => setTDuration(e.target.value)} placeholder="e.g., 32 min" className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Reflection Prompt (Optional)</label>
            <input value={tPrompt} onChange={(e) => setTPrompt(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Transcript / Study Notes (Optional)</label>
            <textarea rows={2} value={tNotes} onChange={(e) => setTNotes(e.target.value)} className={inputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setTeachingModal(null)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Teaching</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
