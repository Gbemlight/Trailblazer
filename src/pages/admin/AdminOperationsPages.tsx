import React, { useState } from 'react';
import {
  Plus,
  Lock,
  Download,
  Trash2,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  VisibilityPill,
  Modal,
  inputClass,
  labelClass,
  primaryBtnClass,
  secondaryBtnClass,
} from '../../components/ui';
import { exportToCsv, formatDateTime, formatShortDate } from '../../lib/mediaEmbeds';
import type { AdmissionMode, ReflectionVisibility } from '../../types';

export const AdminAssignmentsPage: React.FC = () => {
  const { state, saveAssignment, reviewSubmission } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const [linked, setLinked] = useState('');
  const [subType, setSubType] = useState<'text' | 'file' | 'both'>('both');

  const [feedbackDrafts, setFeedbackDrafts] = useState<Record<string, string>>({});

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    saveAssignment({
      title,
      instructions,
      linkedContentLabel: linked,
      submissionType: subType,
      requiresReview: true,
      status: 'published',
    });
    setTitle('');
    setInstructions('');
    setLinked('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Assignments &amp; Reviews
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Create practical tasks and send direct founder feedback to member submissions.
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-4 w-4" /> New Assignment
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-base font-bold text-[#14243A]">
          Submitted Work ({state.submissions.length})
        </h2>
        {state.submissions.map((sub) => {
          const member = state.users.find((u) => u.id === sub.memberId);
          const asg = state.assignments.find((a) => a.id === sub.assignmentId);
          return (
            <div key={sub.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={sub.status === 'reviewed' ? 'sage' : 'amber'}>
                    {sub.status}
                  </Badge>
                  <span className="text-sm font-bold text-[#14243A]">
                    {member?.fullName ?? 'Member'}
                  </span>
                  <span className="text-xs text-[#6C7888]">· {asg?.title}</span>
                </div>
                <span className="text-xs text-[#7B8797]">{formatShortDate(sub.submittedAt)}</span>
              </div>
              <p className="mt-3 rounded-xl bg-[#FAF8F4] p-4 text-sm leading-relaxed text-[#2C3A4D]">
                {sub.responseText}
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  value={feedbackDrafts[sub.id] ?? sub.founderFeedback ?? ''}
                  onChange={(e) => setFeedbackDrafts((p) => ({ ...p, [sub.id]: e.target.value }))}
                  placeholder="Write founder feedback for the member..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() =>
                    reviewSubmission(
                      sub.id,
                      'reviewed',
                      feedbackDrafts[sub.id] ?? sub.founderFeedback ?? 'Reviewed with encouragement.'
                    )
                  }
                  className={`${primaryBtnClass} shrink-0`}
                >
                  Save Feedback
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Assignment">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className={labelClass}>Assignment Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Linked Book / Pathway / Teaching (Optional)</label>
            <input value={linked} onChange={(e) => setLinked(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Instructions</label>
            <textarea required rows={4} value={instructions} onChange={(e) => setInstructions(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Submission Format</label>
            <select value={subType} onChange={(e) => setSubType(e.target.value as typeof subType)} className={inputClass}>
              <option value="both">Text or File Upload</option>
              <option value="text">Text Only</option>
              <option value="file">File Only</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Publish Assignment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export const AdminReflectionsPage: React.FC = () => {
  const { state, addReflectionFeedback } = useStore();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  // STRICT PRIVACY: Private reflections are NEVER displayed in Admin view
  const sharedReflections = state.reflections.filter((r) => r.visibility !== 'private');
  const hiddenPrivateCount = state.reflections.filter((r) => r.visibility === 'private').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
          Shared Reflections
        </h1>
        <p className="mt-1 text-sm text-[#525F70]">
          Review only reflections explicitly shared with the founder or submitted for review.
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-[#14243A]/12 bg-white px-4 py-3 text-xs text-[#4C596A]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14243A]" />
        <p>
          <strong>Privacy Lock Active:</strong> {hiddenPrivateCount} member reflection(s) marked <em>Private to me</em> are strictly excluded from this view and protected at the database level.
        </p>
      </div>

      <div className="space-y-4">
        {sharedReflections.map((r) => {
          const member = state.users.find((u) => u.id === r.memberId);
          return (
            <div key={r.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <VisibilityPill visibility={r.visibility} />
                  <span className="text-sm font-bold text-[#14243A]">{member?.fullName}</span>
                  <span className="text-xs text-[#6C7888]">· {r.linkedTitle}</span>
                </div>
                <span className="text-xs text-[#7B8797]">{formatShortDate(r.createdAt)}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#2C3A4D]">{r.content}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  value={drafts[r.id] ?? r.founderFeedback ?? ''}
                  onChange={(e) => setDrafts((p) => ({ ...p, [r.id]: e.target.value }))}
                  placeholder="Optional founder response..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => addReflectionFeedback(r.id, drafts[r.id] ?? r.founderFeedback ?? '')}
                  className={`${primaryBtnClass} shrink-0`}
                >
                  Send Response
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AdminAssessmentsPage: React.FC = () => {
  const { state, saveAssessment } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [qText, setQText] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    saveAssessment({
      title,
      linkedType: 'spotify',
      linkedId: state.teachings[0]?.id ?? 'sp_1',
      linkedTitle: state.teachings[0]?.title ?? 'Selected Teaching',
      passingScore: 70,
      questions: [
        { id: `q_${Date.now()}`, question: qText, options: [opt1, opt2], correctIndex: 0 },
      ],
    });
    setTitle('');
    setQText('');
    setOpt1('');
    setOpt2('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Assessments</h1>
          <p className="mt-1 text-sm text-[#525F70]">Create optional knowledge check-ins for selected books or teachings.</p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-4 w-4" /> New Check-In
        </button>
      </div>
      <div className="space-y-4">
        {state.assessments.map((a) => (
          <div key={a.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <Badge tone="gold">{a.linkedTitle}</Badge>
            <h3 className="mt-2 font-display text-lg font-bold text-[#14243A]">{a.title}</h3>
            <p className="mt-1 text-xs text-[#6C7888]">{a.questions.length} question(s) · Guideline: {a.passingScore}%</p>
          </div>
        ))}
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Optional Check-In">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className={labelClass}>Check-In Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Question</label>
            <input required value={qText} onChange={(e) => setQText(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Correct Option</label>
            <input required value={opt1} onChange={(e) => setOpt1(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Distractor Option</label>
            <input required value={opt2} onChange={(e) => setOpt2(e.target.value)} className={inputClass} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Assessment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export const AdminProgressPage: React.FC = () => {
  const { state } = useStore();
  const members = state.users.filter((u) => u.role === 'member');

  const exportProgress = () => {
    exportToCsv(
      'trailblazers-member-progress.csv',
      members.map((m) => {
        const prg = state.progress.filter((p) => p.memberId === m.id && p.status === 'completed');
        const subs = state.submissions.filter((s) => s.memberId === m.id);
        return {
          Member: m.fullName,
          Email: m.email,
          Status: m.status,
          ChaptersRead: prg.filter((p) => p.itemType === 'chapter').length,
          SpotifyConfirmed: prg.filter((p) => p.itemType === 'spotify').length,
          YouTubeConfirmed: prg.filter((p) => p.itemType === 'youtube').length,
          AssignmentsSubmitted: subs.length,
          SharedReflections: state.reflections.filter((r) => r.memberId === m.id && r.visibility !== 'private').length,
        };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Progress &amp; Reports
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Honest engagement records (private reflections remain excluded from counts).
          </p>
        </div>
        <button type="button" onClick={exportProgress} className={secondaryBtnClass}>
          <Download className="h-4 w-4" /> Export Progress CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#14243A]/10 text-[11px] font-bold uppercase tracking-wider text-[#6C7888]">
              <th className="pb-3 pr-4">Member</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 pr-4">Chapters</th>
              <th className="pb-3 pr-4">Spotify</th>
              <th className="pb-3 pr-4">YouTube</th>
              <th className="pb-3 pr-4">Assignments</th>
              <th className="pb-3">Shared Reflections</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#14243A]/8">
            {members.map((m) => {
              const prg = state.progress.filter((p) => p.memberId === m.id && p.status === 'completed');
              return (
                <tr key={m.id}>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-[#14243A]">{m.fullName}</p>
                    <p className="text-xs text-[#6C7888]">{m.email}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <Badge tone={m.status === 'active' ? 'sage' : 'amber'}>{m.status}</Badge>
                  </td>
                  <td className="py-3.5 pr-4 font-semibold">{prg.filter((p) => p.itemType === 'chapter').length}</td>
                  <td className="py-3.5 pr-4 font-semibold">{prg.filter((p) => p.itemType === 'spotify').length}</td>
                  <td className="py-3.5 pr-4 font-semibold">{prg.filter((p) => p.itemType === 'youtube').length}</td>
                  <td className="py-3.5 pr-4 font-semibold">{state.submissions.filter((s) => s.memberId === m.id).length}</td>
                  <td className="py-3.5 font-semibold">
                    {state.reflections.filter((r) => r.memberId === m.id && r.visibility !== 'private').length}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminSessionsPage: React.FC = () => {
  const { state, saveSession, deleteSession } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [startsAt, setStartsAt] = useState('2027-02-01T18:00');
  const [link, setLink] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveSession({
      title,
      description: desc,
      startsAt: new Date(startsAt).toISOString(),
      timezone: 'WAT (UTC+1)',
      meetingLink: link,
      isVisible: true,
    });
    setTitle('');
    setDesc('');
    setLink('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Mentorship Sessions</h1>
          <p className="mt-1 text-sm text-[#525F70]">Schedule optional live founder sessions and meeting details.</p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-4 w-4" /> Schedule Session
        </button>
      </div>
      <div className="space-y-4">
        {state.sessions.map((s) => (
          <div key={s.id} className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <div>
              <Badge tone="gold">{formatDateTime(s.startsAt)} · {s.timezone}</Badge>
              <h3 className="mt-2 font-display text-lg font-bold text-[#14243A]">{s.title}</h3>
              <p className="mt-1 text-xs text-[#525F70]">{s.description}</p>
            </div>
            <button
              type="button"
              onClick={() => deleteSession(s.id)}
              className="rounded-lg p-2 text-[#7B8797] hover:bg-rose-50 hover:text-rose-700"
              aria-label="Delete session"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Mentorship Session">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={labelClass}>Session Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Date &amp; Time</label>
            <input type="datetime-local" required value={startsAt} onChange={(e) => setStartsAt(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Meeting Link (Optional)</label>
            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className={inputClass} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className={secondaryBtnClass}>Cancel</button>
            <button type="submit" className={primaryBtnClass}>Publish Session</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export const AdminAnnouncementsPage: React.FC = () => {
  const { state, saveAnnouncement } = useStore();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    saveAnnouncement({
      title,
      body,
      audience: 'All Active Members',
      status: 'published',
    });
    setTitle('');
    setBody('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Announcements</h1>
        <p className="mt-1 text-sm text-[#525F70]">Publish updates that immediately notify active members inside the portal.</p>
      </div>
      <form onSubmit={handlePublish} className="space-y-4 rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <div>
          <label className={labelClass}>Announcement Title</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Message</label>
          <textarea required rows={3} value={body} onChange={(e) => setBody(e.target.value)} className={inputClass} />
        </div>
        <button type="submit" className={primaryBtnClass}>Publish &amp; Notify Members</button>
      </form>
      <div className="space-y-3">
        {state.announcements.map((a) => (
          <div key={a.id} className="rounded-2xl border border-[#14243A]/10 bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#14243A]">{a.title}</h3>
              <span className="text-xs text-[#7B8797]">{formatShortDate(a.publishedAt)}</span>
            </div>
            <p className="mt-1.5 text-sm text-[#525F70]">{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminAuditLogsPage: React.FC = () => {
  const { state } = useStore();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">Audit Logs</h1>
        <p className="mt-1 text-sm text-[#525F70]">Chronological trail of administrative and configuration changes.</p>
      </div>
      <div className="divide-y divide-[#14243A]/8 rounded-2xl border border-[#14243A]/10 bg-white px-6">
        {state.auditLogs.map((log) => (
          <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-4 text-xs">
            <div>
              <p className="font-semibold text-[#14243A]">{log.action}</p>
              <p className="text-[#6C7888]">{log.target} · {log.actorName}</p>
            </div>
            <span className="text-[#7B8797]">{formatDateTime(log.createdAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const { state, updateSettings, addCategory, deleteCategory, resetDemoState } = useStore();
  const [hero, setHero] = useState(state.settings.heroHeadline);
  const [bio, setBio] = useState(state.settings.founderBio);
  const [email, setEmail] = useState(state.settings.contactEmail);
  const [spotifyUrl, setSpotifyUrl] = useState(state.settings.spotifyChannelUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(state.settings.youtubeChannelUrl);
  const [admission, setAdmission] = useState<AdmissionMode>(state.settings.admissionMode);
  const [defVis, setDefVis] = useState<ReflectionVisibility>(state.settings.defaultReflectionVisibility);
  const [newCatName, setNewCatName] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      heroHeadline: hero,
      founderBio: bio,
      contactEmail: email,
      spotifyChannelUrl: spotifyUrl,
      youtubeChannelUrl: youtubeUrl,
      admissionMode: admission,
      defaultReflectionVisibility: defVis,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Platform Settings
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Changes here update the Public Website and Member Portal immediately.
          </p>
        </div>
        <button type="button" onClick={resetDemoState} className={secondaryBtnClass}>
          <RotateCcw className="h-4 w-4" /> Reset Preview Data
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Admission Model (updates /join live)</label>
            <select value={admission} onChange={(e) => setAdmission(e.target.value as AdmissionMode)} className={inputClass}>
              <option value="application_approval">Application &amp; Founder Approval</option>
              <option value="open_registration">Open Registration</option>
              <option value="invitation_only">Invitation Only</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Default Reflection Visibility</label>
            <select value={defVis} onChange={(e) => setDefVis(e.target.value as ReflectionVisibility)} className={inputClass}>
              <option value="private">Private to member (Recommended)</option>
              <option value="visible_to_founder">Visible to founder</option>
              <option value="submitted_for_review">Submitted for review</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass}>Public Homepage Headline</label>
          <input value={hero} onChange={(e) => setHero(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Founder Biography (Editable Copy)</label>
          <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Contact Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Official Spotify Channel URL</label>
            <input value={spotifyUrl} onChange={(e) => setSpotifyUrl(e.target.value)} placeholder="https://open.spotify.com/..." className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Official YouTube Channel URL</label>
            <input value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} placeholder="https://youtube.com/..." className={inputClass} />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F5239]">
              <CheckCircle2 className="h-4 w-4" /> Settings saved &amp; applied live.
            </span>
          ) : (
            <span />
          )}
          <button type="submit" className={primaryBtnClass}>Save Platform Settings</button>
        </div>
      </form>

      {/* Editable Categories */}
      <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <h2 className="font-display text-base font-bold text-[#14243A]">
          Editable Categories / Topics
        </h2>
        <p className="mt-1 text-xs text-[#6C7888]">
          Never hard-coded — add or remove topics as the founder refines the curriculum.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {state.categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-semibold text-[#14243A] ring-1 ring-[#14243A]/10"
            >
              {cat.name}
              <button
                type="button"
                onClick={() => deleteCategory(cat.id)}
                className="text-[#7B8797] hover:text-rose-700"
                aria-label={`Remove ${cat.name}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="mt-4 flex max-w-md gap-2">
          <input
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Add new category..."
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => {
              if (!newCatName.trim()) return;
              addCategory(newCatName, 'Founder-added category');
              setNewCatName('');
            }}
            className={secondaryBtnClass}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};
