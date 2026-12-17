import React, { useState } from 'react';
import {
  CheckSquare,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Megaphone,
  TrendingUp,
  Settings,
  HelpCircle,
  AlertTriangle,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  ProgressBar,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import { formatDateTime, formatShortDate } from '../../lib/mediaEmbeds';

export const AssessmentsPage: React.FC = () => {
  const { state, currentUser, recordAttempt } = useStore();
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});
  const [resultMsg, setResultMsg] = useState<Record<string, { score: number; passed: boolean }>>({});

  const submitQuiz = (assessmentId: string) => {
    const quiz = state.assessments.find((a) => a.id === assessmentId);
    if (!quiz) return;
    const chosen = answers[assessmentId] ?? {};
    let correct = 0;
    quiz.questions.forEach((q, idx) => {
      if (chosen[idx] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;
    recordAttempt(assessmentId, score, passed);
    setResultMsg((prev) => ({ ...prev, [assessmentId]: { score, passed } }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Assessments</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Optional knowledge check-ins created by the founder. Not every teaching requires a quiz.
        </p>
      </div>

      <div className="space-y-6">
        {state.assessments.map((quiz) => {
          const lastAttempt = state.attempts.find(
            (a) => a.assessmentId === quiz.id && a.memberId === currentUser?.id
          );
          const feedback = resultMsg[quiz.id];

          return (
            <div key={quiz.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="gold">{quiz.linkedTitle}</Badge>
                {lastAttempt && (
                  <Badge tone={lastAttempt.passed ? 'sage' : 'amber'}>
                    Last score: {lastAttempt.score}%
                  </Badge>
                )}
              </div>
              <h2 className="mt-2.5 font-display text-lg font-bold text-[#14243A]">
                <CheckSquare className="mr-2 inline h-4.5 w-4.5 text-[#A67F43]" />
                {quiz.title}
              </h2>

              <div className="mt-5 space-y-5">
                {quiz.questions.map((q, qIdx) => (
                  <div key={q.id} className="rounded-xl bg-[#FAF8F4] p-4">
                    <p className="text-sm font-semibold text-[#14243A]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => (
                        <label
                          key={opt}
                          className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#14243A]/10 bg-white px-3.5 py-2.5 text-xs text-[#3E4C5E] hover:border-[#C49B5D]"
                        >
                          <input
                            type="radio"
                            name={`${quiz.id}_${qIdx}`}
                            checked={answers[quiz.id]?.[qIdx] === optIdx}
                            onChange={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [quiz.id]: { ...(prev[quiz.id] ?? {}), [qIdx]: optIdx },
                              }))
                            }
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {feedback ? (
                  <p className={`text-sm font-semibold ${feedback.passed ? 'text-[#3F5239]' : 'text-amber-800'}`}>
                    Score: {feedback.score}% — {feedback.passed ? 'Well done! Check-in complete.' : 'Review the material and try again whenever you wish.'}
                  </p>
                ) : (
                  <span className="text-xs text-[#6C7888]">Passing check-in guideline: {quiz.passingScore}%</span>
                )}
                <button type="button" onClick={() => submitQuiz(quiz.id)} className={primaryBtnClass}>
                  Submit Check-In
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ProgressPage: React.FC = () => {
  const { state, currentUser } = useStore();
  const memberId = currentUser?.id ?? '';

  const myProgress = state.progress.filter((p) => p.memberId === memberId && p.status === 'completed');
  const myRefs = state.reflections.filter((r) => r.memberId === memberId);

  const totalChapters = state.books.reduce((s, b) => s + b.chapters.length, 0);
  const doneChapters = myProgress.filter((p) => p.itemType === 'chapter').length;
  const totalSpotify = state.teachings.filter((t) => t.type === 'spotify' && t.status === 'published').length;
  const doneSpotify = myProgress.filter((p) => p.itemType === 'spotify').length;
  const totalYouTube = state.teachings.filter((t) => t.type === 'youtube' && t.status === 'published').length;
  const doneYouTube = myProgress.filter((p) => p.itemType === 'youtube').length;
  const totalAssignments = state.assignments.filter((a) => a.status === 'published').length;
  const doneAssignments = myProgress.filter((p) => p.itemType === 'assignment').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">My Progress</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Personal, non-competitive reflection of your learning consistency.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-[#7C8D74]/30 bg-[#E6EBE3]/60 px-5 py-4 text-xs text-[#3F5239]">
        <InfinityIcon className="h-5 w-5 shrink-0" />
        <p>
          <strong>No leaderboard. No graduation clock.</strong> Progress here tracks only your personal journey — completing current items keeps you active for future books and teachings.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          { label: 'Book Chapters Read', done: doneChapters, total: totalChapters, tone: 'navy' as const },
          { label: 'Spotify Teachings Confirmed', done: doneSpotify, total: totalSpotify, tone: 'sage' as const },
          { label: 'YouTube Teachings Confirmed', done: doneYouTube, total: totalYouTube, tone: 'gold' as const },
          { label: 'Practical Assignments Submitted', done: doneAssignments, total: totalAssignments, tone: 'navy' as const },
        ].map((row) => (
          <div key={row.label} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#14243A]">{row.label}</span>
              <span className="font-display text-lg font-bold text-[#14243A]">
                {row.done} / {row.total}
              </span>
            </div>
            <div className="mt-3">
              <ProgressBar value={row.total ? (row.done / row.total) * 100 : 0} tone={row.tone} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#14243A]">
          <TrendingUp className="h-4 w-4 text-[#A67F43]" /> Recent Confirmed Activity
        </h3>
        <p className="mt-1 text-xs text-[#6C7888]">
          {myRefs.length} journal reflections saved · {myProgress.length} confirmed learning items
        </p>
        <div className="mt-4 divide-y divide-[#14243A]/8">
          {myProgress.length === 0 ? (
            <p className="py-4 text-sm text-[#6C7888]">
              As you confirm readings, teachings, and assignments, they will appear here chronologically.
            </p>
          ) : (
            myProgress.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs">
                <span className="flex items-center gap-2 font-medium text-[#14243A]">
                  <CheckCircle2 className="h-4 w-4 text-[#6F8268]" />
                  {p.itemType.toUpperCase()} completed ({p.confirmationMethod.replace('_', ' ')})
                </span>
                <span className="text-[#7B8797]">{formatShortDate(p.completedAt)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const SessionsPage: React.FC = () => {
  const { state } = useStore();
  const sessions = state.sessions.filter((s) => s.isVisible);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Mentorship Sessions</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Optional founder-led gatherings, meeting details, and session preparation notes.
        </p>
      </div>
      <div className="space-y-4">
        {sessions.map((s) => (
          <div key={s.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge tone="gold">
                  <Calendar className="h-3 w-3" /> {formatDateTime(s.startsAt)} · {s.timezone}
                </Badge>
                <h2 className="mt-2.5 font-display text-xl font-bold text-[#14243A]">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525F70]">{s.description}</p>
                {s.materialsNotes && (
                  <p className="mt-3 rounded-xl bg-[#FAF8F4] px-4 py-2.5 text-xs text-[#4C596A]">
                    <strong>Preparation notes:</strong> {s.materialsNotes}
                  </p>
                )}
              </div>
              {s.meetingLink ? (
                <a href={s.meetingLink} target="_blank" rel="noreferrer" className={primaryBtnClass}>
                  Join Session <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="rounded-full bg-[#14243A]/6 px-3 py-1.5 text-xs font-medium text-[#606D7E]">
                  Meeting link pending confirmation
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AnnouncementsPage: React.FC = () => {
  const { state } = useStore();
  const list = state.announcements.filter((a) => a.status === 'published');
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Announcements</h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Updates and important notices directly from Oluwaferanmi Famawode (PD) and the platform team.
        </p>
      </div>
      <div className="space-y-4">
        {list.map((a) => (
          <article key={a.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="navy"><Megaphone className="h-3 w-3" /> {a.audience}</Badge>
              <span className="text-xs text-[#7B8797]">{formatShortDate(a.publishedAt)}</span>
            </div>
            <h2 className="mt-3 font-display text-lg font-bold text-[#14243A]">{a.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525F70]">{a.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export const MemberSettingsPage: React.FC = () => {
  const { currentUser, updateCurrentUserProfile, requestAccountClosure } = useStore();
  const [fullName, setFullName] = useState(currentUser?.fullName ?? '');
  const [preferredName, setPreferredName] = useState(currentUser?.preferredName ?? '');
  const [bio, setBio] = useState(currentUser?.bio ?? '');
  const [notifEmail, setNotifEmail] = useState(currentUser?.notificationEmail ?? true);
  const [notifApp, setNotifApp] = useState(currentUser?.notificationInApp ?? true);
  const [saved, setSaved] = useState(false);
  const [closureReason, setClosureReason] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMessage, setPwMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPwMessage({ type: 'err', text: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMessage({ type: 'err', text: 'New password and confirmation do not match.' });
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPwMessage({ type: 'ok', text: 'Password update request recorded.' });
    setTimeout(() => setPwMessage(null), 4000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({
      fullName,
      preferredName,
      bio,
      notificationEmail: notifEmail,
      notificationInApp: notifApp,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
          <Settings className="h-6 w-6 text-[#A67F43]" /> Profile &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-[#525F70]">Manage your details, notification preferences, or account status.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Full Name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Preferred Name</label>
            <input value={preferredName} onChange={(e) => setPreferredName(e.target.value)} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Short Bio (Optional)</label>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className={inputClass} />
        </div>
        <div className="space-y-2 border-t border-[#14243A]/8 pt-4 text-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6C7888]">Notification Preferences</p>
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={notifApp} onChange={(e) => setNotifApp(e.target.checked)} />
            <span>In-platform notifications (new assignments, feedback, announcements)</span>
          </label>
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={notifEmail} onChange={(e) => setNotifEmail(e.target.checked)} />
            <span>Email notifications (once founder confirms email provider)</span>
          </label>
        </div>
        <div className="flex items-center justify-between">
          {saved ? <span className="text-xs font-semibold text-[#3F5239]">Changes saved.</span> : <span />}
          <button type="submit" className={primaryBtnClass}>Save Preferences</button>
        </div>
      </form>

      <form onSubmit={handlePasswordSubmit} className="space-y-4 rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <h3 className="font-display text-base font-bold text-[#14243A]">Change Password</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Current Password</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>New Password</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min. 8 characters"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Confirm New Password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {pwMessage ? (
            <span className={`text-xs font-semibold ${pwMessage.type === 'ok' ? 'text-[#3F5239]' : 'text-rose-700'}`}>
              {pwMessage.text}
            </span>
          ) : (
            <span />
          )}
          <button type="submit" className={secondaryBtnClass}>Update Password</button>
        </div>
      </form>

      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-rose-900">
          <AlertTriangle className="h-4.5 w-4.5" /> Request Account Deactivation / Closure
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-rose-800/80">
          Membership is always voluntary. You may pause or request closure anytime; our privacy notice explains how your records and data deletion requests are handled.
        </p>
        {currentUser?.closureRequested ? (
          <p className="mt-4 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-rose-900">
            Closure request submitted and recorded for founder/admin review.
          </p>
        ) : (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              value={closureReason}
              onChange={(e) => setClosureReason(e.target.value)}
              placeholder="Optional note or reason..."
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => requestAccountClosure(closureReason || 'Member requested voluntary closure')}
              className={secondaryBtnClass}
            >
              Submit Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const MemberHelpPage: React.FC = () => {
  const { currentUser, submitSupportMessage } = useStore();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSupportMessage({
      senderName: currentUser?.fullName ?? 'Member',
      senderEmail: currentUser?.email ?? '',
      subject,
      message,
      source: 'member_help',
    });
    setSubject('');
    setMessage('');
    setSent(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
          <HelpCircle className="h-6 w-6 text-[#A67F43]" /> Help &amp; Contact
        </h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Ask a technical question or send a note to Oluwaferanmi Famawode (PD) and the support team.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-2xl border border-[#14243A]/10 bg-white p-6">
        {sent && (
          <div className="rounded-xl bg-[#E6EBE3] px-4 py-3 text-xs font-semibold text-[#3F5239]">
            Thank you — your message has been received by the team.
          </div>
        )}
        <div>
          <label className={labelClass}>Subject</label>
          <input required value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>How can we help?</label>
          <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} />
        </div>
        <button type="submit" className={primaryBtnClass}>Send Message</button>
      </form>
    </div>
  );
};
