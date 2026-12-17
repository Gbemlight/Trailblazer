import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BookOpen,
  Headphones,
  PlaySquare,
  CheckCircle2,
  Circle,
  Download,
  Lock,
  ArrowLeft,
  Search,
  Feather,
  Info,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import { BookCover } from '../../components/BookCover';
import { MediaEmbedPlayer } from '../../components/MediaEmbedPlayer';
import {
  Badge,
  ProgressBar,
  Modal,
  EmptyState,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import type { ReflectionVisibility } from '../../types';

export const LearningHubPage: React.FC = () => {
  const { state, currentUser } = useStore();
  const [search, setSearch] = useState('');
  const [formatFilter, setFormatFilter] = useState<'all' | 'book' | 'spotify' | 'youtube'>('all');
  const [catFilter, setCatFilter] = useState('all');

  const isDone = (type: string, id: string) =>
    state.progress.some(
      (p) => p.memberId === currentUser?.id && p.itemType === type && p.itemId === id && p.status === 'completed'
    );

  const items = [
    ...state.books
      .filter((b) => b.status === 'published')
      .map((b) => ({
        id: b.id,
        format: 'book' as const,
        title: b.title,
        desc: b.description,
        categoryId: b.categoryId,
        to: `/portal/books/${b.id}`,
        meta: `${b.chapters.length} chapters`,
        completed: b.chapters.length > 0 && b.chapters.every((ch) => isDone('chapter', ch.id)),
      })),
    ...state.teachings
      .filter((t) => t.status === 'published')
      .map((t) => ({
        id: t.id,
        format: t.type,
        title: t.title,
        desc: t.description,
        categoryId: t.categoryId,
        to: `/portal/${t.type}`,
        meta: t.durationLabel || 'Duration TBD',
        completed: isDone(t.type, t.id),
      })),
  ].filter((item) => {
    const matchFormat = formatFilter === 'all' || item.format === formatFilter;
    const matchCat = catFilter === 'all' || item.categoryId === catFilter;
    const matchQuery =
      !search.trim() ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchFormat && matchCat && matchQuery;
  });

  const publishedResources = state.resources.filter((r) => r.status === 'published');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Learning Hub</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          One central library combining all books, Spotify audio teachings, YouTube video teachings, and study resources.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#14243A]/10 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8797]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books, audio teachings, video teachings..."
            className={`${inputClass} pl-10`}
          />
        </div>
        <select
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value as typeof formatFilter)}
          className={`${inputClass} sm:w-44`}
        >
          <option value="all">All Formats</option>
          <option value="book">Books</option>
          <option value="spotify">Spotify Teachings</option>
          <option value="youtube">YouTube Teachings</option>
        </select>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className={`${inputClass} sm:w-52`}
        >
          <option value="all">All Topics</option>
          {state.categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No matching items found"
          description="Try adjusting your search or filter selections."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const cat = state.categories.find((c) => c.id === item.categoryId);
            return (
              <Link
                key={`${item.format}_${item.id}`}
                to={item.to}
                className="flex flex-col rounded-2xl border border-[#14243A]/10 bg-white p-5 transition hover:border-[#C49B5D]/50 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    tone={
                      item.format === 'book' ? 'navy' : item.format === 'spotify' ? 'spotify' : 'youtube'
                    }
                  >
                    {item.format === 'book' ? (
                      <><BookOpen className="h-3 w-3" /> Book</>
                    ) : item.format === 'spotify' ? (
                      <><Headphones className="h-3 w-3" /> Spotify</>
                    ) : (
                      <><PlaySquare className="h-3 w-3" /> YouTube</>
                    )}
                  </Badge>
                  {item.completed && <CheckCircle2 className="h-4.5 w-4.5 text-[#6F8268]" />}
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#14243A]">{item.title}</h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#525F70]">
                  {item.desc}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#14243A]/8 pt-3 text-[11px] font-medium text-[#6C7888]">
                  <span>{cat?.name ?? 'General'}</span>
                  <span>{item.meta}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {publishedResources.length > 0 && (
        <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <h2 className="font-display text-base font-bold text-[#14243A]">
            Downloadable Resources &amp; Worksheets
          </h2>
          <div className="mt-4 divide-y divide-[#14243A]/8">
            {publishedResources.map((res) => (
              <div key={res.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-[#14243A]">{res.title}</p>
                  <p className="text-xs text-[#6C7888]">{res.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="neutral">{res.fileType}</Badge>
                  {res.allowDownload && (
                    <button
                      type="button"
                      onClick={() => alert('The resource file for this item has not been uploaded yet.')}
                      className={`${secondaryBtnClass} px-3 py-1.5 text-xs`}
                    >
                      <Download className="h-3.5 w-3.5" /> Download
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export const BookshelfPage: React.FC = () => {
  const { state, currentUser } = useStore();
  const books = state.books.filter((b) => b.status === 'published');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">My Bookshelf</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Read chapter by chapter, track your personal progress, and attach reflections directly to your reading.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
          const completed = book.chapters.filter((ch) =>
            state.progress.some(
              (p) => p.memberId === currentUser?.id && p.itemType === 'chapter' && p.itemId === ch.id && p.status === 'completed'
            )
          ).length;
          const pct = book.chapters.length ? (completed / book.chapters.length) * 100 : 0;

          return (
            <div key={book.id} className="flex flex-col rounded-2xl border border-[#14243A]/10 bg-white p-5">
              <div className="mx-auto w-full max-w-[200px]">
                <BookCover book={book} />
              </div>
              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap gap-1.5">
                  <Badge tone={book.allowDownload ? 'sage' : 'neutral'}>
                    {book.allowDownload ? 'Download allowed' : 'Online reading only'}
                  </Badge>
                </div>
                <h2 className="mt-2.5 font-display text-lg font-bold text-[#14243A]">{book.title}</h2>
                <p className="mt-1 text-xs text-[#6C7888]">
                  {completed} of {book.chapters.length} chapters marked read
                </p>
                <div className="mt-2.5">
                  <ProgressBar value={pct} tone="navy" />
                </div>
                <div className="mt-5 flex gap-2">
                  <Link to={`/portal/books/${book.id}`} className={`${primaryBtnClass} flex-1 py-2 text-xs`}>
                    Open Reader
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const BookReaderPage: React.FC = () => {
  const { bookId } = useParams();
  const { state, currentUser, toggleItemCompleted, saveReflection, markItemCompleted } = useStore();
  const book = state.books.find((b) => b.id === bookId);

  const [activeChapterId, setActiveChapterId] = useState(book?.chapters[0]?.id ?? '');
  const [reflectionText, setReflectionText] = useState('');
  const [visibility, setVisibility] = useState<ReflectionVisibility>(
    state.settings.defaultReflectionVisibility
  );
  const [savedNotice, setSavedNotice] = useState(false);

  if (!book) {
    return (
      <EmptyState
        icon={<BookOpen className="h-5 w-5" />}
        title="Book not found"
        description="Return to your bookshelf to select a title."
        action={<Link to="/portal/books" className={primaryBtnClass}>Back to Bookshelf</Link>}
      />
    );
  }

  const chapter = book.chapters.find((c) => c.id === activeChapterId) ?? book.chapters[0];
  const isChapterRead = (id: string) =>
    state.progress.some(
      (p) => p.memberId === currentUser?.id && p.itemType === 'chapter' && p.itemId === id && p.status === 'completed'
    );

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionText.trim() || !chapter) return;
    saveReflection({
      linkedType: 'chapter',
      linkedId: chapter.id,
      linkedTitle: `${book.title} · ${chapter.title}`,
      prompt: chapter.reflectionPrompt,
      content: reflectionText.trim(),
      visibility,
    });
    markItemCompleted('chapter', chapter.id, 'reflection_submitted');
    setReflectionText('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/portal/books" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#525F70] hover:text-[#14243A]">
          <ArrowLeft className="h-4 w-4" /> Back to Bookshelf
        </Link>
        {book.allowDownload ? (
          <button
            type="button"
            onClick={() => alert('The approved digital edition file for this title has not been uploaded yet.')}
            className={secondaryBtnClass}
          >
            <Download className="h-4 w-4" /> Download Edition (Signed URL Slot)
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14243A]/6 px-3 py-1.5 text-xs font-medium text-[#525F70]">
            <Lock className="h-3.5 w-3.5" /> Online-only reading (set by founder)
          </span>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Chapter List */}
        <aside className="rounded-2xl border border-[#14243A]/10 bg-white p-5 lg:col-span-4">
          <h2 className="font-display text-base font-bold text-[#14243A]">{book.title}</h2>
          <p className="mt-0.5 text-xs text-[#A67F43]">{book.author}</p>
          <div className="mt-5 space-y-1.5">
            {book.chapters.map((ch) => {
              const read = isChapterRead(ch.id);
              const active = ch.id === chapter?.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                    active ? 'bg-[#14243A] text-white' : 'text-[#425063] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {read ? (
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-[#E5C890]' : 'text-[#6F8268]'}`} />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-40" />
                  )}
                  <span className="font-medium leading-snug">
                    {ch.order}. {ch.title}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Reader & Chapter Reflection */}
        <div className="space-y-5 lg:col-span-8">
          {chapter ? (
            <>
              <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge tone="navy">Chapter {chapter.order}</Badge>
                  <button
                    type="button"
                    onClick={() => toggleItemCompleted('chapter', chapter.id)}
                    className={isChapterRead(chapter.id) ? secondaryBtnClass : primaryBtnClass}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isChapterRead(chapter.id) ? 'Marked as Read' : 'Mark Chapter as Read'}
                  </button>
                </div>
                <h1 className="mt-4 font-display text-2xl font-bold text-[#14243A]">
                  {chapter.title}
                </h1>
                <p className="mt-1 text-sm text-[#6C7888]">{chapter.summary}</p>
                <div className="mt-6 rounded-xl border border-[#14243A]/8 bg-[#FAF8F4] p-5 text-[15px] leading-relaxed text-[#2C3A4D]">
                  {chapter.contentPreview}
                </div>
                <p className="mt-4 text-[11px] text-[#7B8797]">{book.copyrightNotice}</p>
              </div>

              <form onSubmit={handleSaveReflection} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
                <div className="flex items-center gap-2">
                  <Feather className="h-4 w-4 text-[#A67F43]" />
                  <h3 className="font-display text-base font-bold text-[#14243A]">
                    Chapter Reflection
                  </h3>
                </div>
                <p className="mt-2 rounded-xl bg-[#F3EFE7] px-4 py-2.5 text-xs italic text-[#4C596A]">
                  Prompt: {chapter.reflectionPrompt}
                </p>
                <textarea
                  rows={4}
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  placeholder="Write your personal notes or reflection..."
                  className={`${inputClass} mt-4`}
                />
                <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <label className="mr-2 text-xs font-semibold text-[#4C596A]">Visibility:</label>
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value as ReflectionVisibility)}
                      className="rounded-lg border border-[#14243A]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#14243A]"
                    >
                      <option value="private">Private to me only</option>
                      <option value="visible_to_founder">Share with founder</option>
                      <option value="submitted_for_review">Submit for founder review</option>
                    </select>
                  </div>
                  <button type="submit" className={primaryBtnClass}>
                    Save Reflection
                  </button>
                </div>
                {savedNotice && (
                  <p className="mt-3 text-xs font-semibold text-[#3F5239]">
                    Reflection saved to your journal &amp; chapter marked read.
                  </p>
                )}
              </form>
            </>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-5 w-5" />}
              title="No chapters added yet"
              description="The founder can add chapters from Admin → Content Library."
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const TeachingsLibraryPage: React.FC<{ type: 'spotify' | 'youtube' }> = ({ type }) => {
  const { state, currentUser, toggleItemCompleted, saveReflection, markItemCompleted } = useStore();
  const [selectedForReflection, setSelectedForReflection] = useState<string | null>(null);
  const [refText, setRefText] = useState('');
  const [visibility, setVisibility] = useState<ReflectionVisibility>(
    state.settings.defaultReflectionVisibility
  );

  const teachings = state.teachings.filter((t) => t.type === type && t.status === 'published');
  const isSpotify = type === 'spotify';

  const isCompleted = (id: string) =>
    state.progress.some(
      (p) => p.memberId === currentUser?.id && p.itemType === type && p.itemId === id && p.status === 'completed'
    );

  const activeTeaching = teachings.find((t) => t.id === selectedForReflection);

  const submitTeachingReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTeaching || !refText.trim()) return;
    saveReflection({
      linkedType: type,
      linkedId: activeTeaching.id,
      linkedTitle: activeTeaching.title,
      prompt: activeTeaching.reflectionPrompt,
      content: refText.trim(),
      visibility,
    });
    markItemCompleted(type, activeTeaching.id, 'reflection_submitted');
    setRefText('');
    setSelectedForReflection(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2.5">
          {isSpotify ? (
            <Headphones className="h-6 w-6 text-emerald-700" />
          ) : (
            <PlaySquare className="h-6 w-6 text-red-700" />
          )}
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            {isSpotify ? 'Spotify Teachings' : 'YouTube Teachings'}
          </h1>
        </div>
        <p className="mt-1 text-sm text-[#525F70]">
          Official embedded {isSpotify ? 'audio' : 'video'} teachings from Oluwaferanmi Famawode (PD).
        </p>
      </div>

      {/* Honest Tracking Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#C49B5D]/30 bg-[#C49B5D]/[0.08] px-4 py-3 text-xs text-[#4C596A]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7F5F29]" />
        <p>
          <strong>Honest Progress Tracking:</strong> Because {isSpotify ? 'Spotify' : 'YouTube'} is a third-party service, marking an item complete is a transparent self-confirmation — not automated proof of every minute {isSpotify ? 'listened' : 'watched'}. Pair it with a reflection for deeper accountability.
        </p>
      </div>

      <div className="space-y-6">
        {teachings.map((t) => {
          const done = isCompleted(t.id);
          const cat = state.categories.find((c) => c.id === t.categoryId);
          return (
            <article key={t.id} className="overflow-hidden rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={isSpotify ? 'spotify' : 'youtube'}>
                    {isSpotify ? 'Audio · Spotify' : 'Video · YouTube'}
                  </Badge>
                  {cat && <Badge tone="neutral">{cat.name}</Badge>}
                  {t.playlistName && <Badge tone="gold">{t.playlistName}</Badge>}
                </div>
                {done && <Badge tone="sage"><CheckCircle2 className="h-3 w-3" /> Confirmed {isSpotify ? 'listened' : 'watched'}</Badge>}
              </div>

              <h2 className="mt-3 font-display text-xl font-bold text-[#14243A]">{t.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#525F70]">{t.description}</p>

              <div className="mt-5">
                <MediaEmbedPlayer teaching={t} />
              </div>

              {t.transcriptNotes && (
                <div className="mt-4 rounded-xl bg-[#FAF8F4] px-4 py-3 text-xs leading-relaxed text-[#525F70]">
                  <span className="font-semibold text-[#14243A]">Teaching Notes / Transcript Slot: </span>
                  {t.transcriptNotes}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#14243A]/8 pt-4">
                <span className="text-xs text-[#6C7888]">
                  Requirement:{' '}
                  <strong className="text-[#14243A]">
                    {t.completionRequirement === 'reflection_required'
                      ? 'Confirmation + Reflection'
                      : 'Self-confirmation'}
                  </strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedForReflection(t.id)}
                    className={secondaryBtnClass}
                  >
                    <Feather className="h-4 w-4" /> Write Reflection
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleItemCompleted(type, t.id)}
                    className={done ? secondaryBtnClass : primaryBtnClass}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {done ? 'Undo Confirmation' : isSpotify ? 'Mark as Listened' : 'Mark as Watched'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        open={!!activeTeaching}
        onClose={() => setSelectedForReflection(null)}
        title={activeTeaching ? `Reflect: ${activeTeaching.title}` : 'Write Reflection'}
        subtitle="Your reflection is private unless you explicitly choose to share it."
      >
        <form onSubmit={submitTeachingReflection} className="space-y-4">
          {activeTeaching?.reflectionPrompt && (
            <p className="rounded-xl bg-[#F3EFE7] px-4 py-3 text-xs italic text-[#4C596A]">
              Prompt: {activeTeaching.reflectionPrompt}
            </p>
          )}
          <div>
            <label className={labelClass}>Your Reflection</label>
            <textarea
              required
              rows={5}
              value={refText}
              onChange={(e) => setRefText(e.target.value)}
              placeholder="Capture your key takeaway and one way you plan to apply it..."
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Reflection Visibility</label>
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
            <button type="button" onClick={() => setSelectedForReflection(null)} className={secondaryBtnClass}>
              Cancel
            </button>
            <button type="submit" className={primaryBtnClass}>
              Save &amp; Confirm Complete
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
