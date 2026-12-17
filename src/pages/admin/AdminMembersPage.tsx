import React, { useState } from 'react';
import { Download, Search, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { useStore } from '../../lib/store';
import { Badge, Modal, inputClass, secondaryBtnClass, primaryBtnClass } from '../../components/ui';
import { exportToCsv, formatShortDate } from '../../lib/mediaEmbeds';
import type { AccountStatus, UserProfile } from '../../types';

export const AdminMembersPage: React.FC = () => {
  const { state, isFounder, reviewApplication, updateUserStatus, updateUserRole } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all');
  const [selectedMember, setSelectedMember] = useState<UserProfile | null>(null);

  const filteredUsers = state.users.filter((u) => {
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const pendingApps = state.applications.filter((a) => a.status === 'pending');

  const handleExportCsv = () => {
    exportToCsv(
      'trailblazers-members.csv',
      state.users.map((u) => ({
        Name: u.fullName,
        Email: u.email,
        Role: u.role,
        Status: u.status,
        Joined: formatShortDate(u.joinedAt),
        ClosureRequested: u.closureRequested ? 'Yes' : 'No',
      }))
    );
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14243A] sm:text-3xl">
            Members &amp; Applications
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Review membership requests, manage account statuses, and export authorised CSV lists.
          </p>
        </div>
        <button type="button" onClick={handleExportCsv} className={secondaryBtnClass}>
          <Download className="h-4 w-4" /> Export Members CSV
        </button>
      </div>

      {/* Pending Applications */}
      {pendingApps.length > 0 && (
        <section className="rounded-2xl border border-[#C49B5D]/40 bg-[#C49B5D]/[0.07] p-6">
          <h2 className="font-display text-base font-bold text-[#14243A]">
            Pending Applications ({pendingApps.length})
          </h2>
          <div className="mt-4 space-y-3">
            {pendingApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#14243A]/10 bg-white p-4 sm:flex-row sm:items-start"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-[#14243A]">{app.fullName}</span>
                    <span className="text-xs text-[#6C7888]">{app.email}</span>
                    {app.howFound && <Badge tone="neutral">{app.howFound}</Badge>}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4C596A]">{app.reason}</p>
                  <p className="mt-1 text-[11px] text-[#7B8797]">Submitted {formatShortDate(app.submittedAt)}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => reviewApplication(app.id, 'active')}
                    className={`${primaryBtnClass} px-3.5 py-2 text-xs`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => reviewApplication(app.id, 'rejected')}
                    className={`${secondaryBtnClass} px-3.5 py-2 text-xs text-rose-700`}
                  >
                    <XCircle className="h-3.5 w-3.5" /> Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Member Directory */}
      <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8797]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search members by name or email..."
              className={`${inputClass} pl-10`}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className={`${inputClass} sm:w-44`}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="deactivated">Deactivated</option>
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#14243A]/10 text-[11px] font-bold uppercase tracking-wider text-[#6C7888]">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Role</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Joined</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14243A]/8">
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-[#14243A]">{u.fullName}</p>
                    <p className="text-xs text-[#6C7888]">{u.email}</p>
                    {u.closureRequested && (
                      <Badge tone="rose" className="mt-1">Closure requested</Badge>
                    )}
                  </td>
                  <td className="py-3.5 pr-4">
                    {isFounder && u.role !== 'founder' ? (
                      <select
                        value={u.role === 'content_admin' ? 'content_admin' : 'member'}
                        onChange={(e) =>
                          updateUserRole(u.id, e.target.value as 'member' | 'content_admin')
                        }
                        className="rounded-lg border border-[#14243A]/15 bg-[#FAF8F4] px-2 py-1 text-xs font-medium text-[#14243A]"
                      >
                        <option value="member">member</option>
                        <option value="content_admin">content admin</option>
                      </select>
                    ) : (
                      <Badge tone={u.role === 'founder' ? 'gold' : u.role === 'content_admin' ? 'navy' : 'neutral'}>
                        {u.role.replace('_', ' ')}
                      </Badge>
                    )}
                  </td>
                  <td className="py-3.5 pr-4">
                    <Badge
                      tone={
                        u.status === 'active' ? 'sage' : u.status === 'paused' ? 'amber' : 'rose'
                      }
                    >
                      {u.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-[#6C7888]">{formatShortDate(u.joinedAt)}</td>
                  <td className="py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedMember(u)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#14243A]/12 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#14243A] hover:bg-[#FAF8F4]"
                      >
                        <Eye className="h-3.5 w-3.5" /> History
                      </button>
                      {u.role !== 'founder' && (
                        <select
                          value={u.status}
                          onChange={(e) => updateUserStatus(u.id, e.target.value as AccountStatus)}
                          className="rounded-lg border border-[#14243A]/15 bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#14243A]"
                        >
                          <option value="active">Active</option>
                          <option value="paused">Paused</option>
                          <option value="deactivated">Deactivated</option>
                        </select>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        title={selectedMember ? selectedMember.fullName : 'Member Profile'}
        subtitle={selectedMember ? `${selectedMember.email} · Joined ${formatShortDate(selectedMember.joinedAt)}` : undefined}
      >
        {selectedMember && (() => {
          const prg = state.progress.filter((p) => p.memberId === selectedMember.id && p.status === 'completed');
          const subs = state.submissions.filter((s) => s.memberId === selectedMember.id);
          const sharedRefs = state.reflections.filter(
            (r) => r.memberId === selectedMember.id && r.visibility !== 'private'
          );
          return (
            <div className="space-y-5">
              {selectedMember.bio && (
                <p className="rounded-xl bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#4C596A]">
                  {selectedMember.bio}
                </p>
              )}
              {selectedMember.closureRequested && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                  <strong>Account Closure Requested:</strong> {selectedMember.closureReason || 'No reason provided.'}
                </div>
              )}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Chapters Read', value: prg.filter((p) => p.itemType === 'chapter').length },
                  { label: 'Spotify Confirmed', value: prg.filter((p) => p.itemType === 'spotify').length },
                  { label: 'YouTube Confirmed', value: prg.filter((p) => p.itemType === 'youtube').length },
                  { label: 'Assignments', value: subs.length },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-[#14243A]/10 bg-white p-3 text-center">
                    <p className="font-display text-xl font-bold text-[#14243A]">{stat.value}</p>
                    <p className="mt-0.5 text-[10px] font-medium text-[#6C7888]">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6C7888]">
                  Shared Reflections ({sharedRefs.length})
                </h4>
                <p className="mt-0.5 text-[11px] text-[#7B8797]">
                  Private member reflections are strictly hidden and never shown here.
                </p>
                <div className="mt-2 space-y-2">
                  {sharedRefs.length === 0 ? (
                    <p className="text-xs text-[#6C7888]">No shared reflections yet.</p>
                  ) : (
                    sharedRefs.map((r) => (
                      <div key={r.id} className="rounded-xl border border-[#14243A]/10 bg-[#FAF8F4] p-3 text-xs">
                        <p className="font-semibold text-[#14243A]">{r.linkedTitle || 'General Reflection'}</p>
                        <p className="mt-1 text-[#4C596A]">{r.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
};
