import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AccountStatus,
  Announcement,
  Assessment,
  Assignment,
  Book,
  BookChapter,
  Category,
  ContentStatus,
  LearningPathway,
  MentorshipSession,
  PathwayItem,
  PathwayItemType,
  PlatformSettings,
  PlatformState,
  Reflection,
  ReflectionVisibility,
  ResourceItem,
  SubmissionStatus,
  Teaching,
  UserProfile,
  UserRole,
} from '../types';
import { SEED_STATE } from './seedData';
import { uid } from './mediaEmbeds';

const STORAGE_KEY = 'trailblazers_preview_state_v1';

interface StoreContextValue {
  state: PlatformState;
  currentUser: UserProfile | null;
  isAdmin: boolean;
  isFounder: boolean;
  isMember: boolean;
  // Auth
  signInByEmail: (email: string) => { ok: boolean; error?: string; user?: UserProfile };
  signInAsDemo: (role: 'member' | 'founder') => void;
  signOut: () => void;
  registerOpenMember: (fullName: string, email: string) => UserProfile;
  // Applications & Members
  submitApplication: (data: { fullName: string; email: string; reason: string; howFound?: string }) => void;
  reviewApplication: (appId: string, status: 'active' | 'rejected', notes?: string) => void;
  updateUserStatus: (userId: string, status: AccountStatus) => void;
  updateUserRole: (userId: string, role: Extract<UserRole, 'member' | 'content_admin'>) => void;
  updateCurrentUserProfile: (patch: Partial<Pick<UserProfile, 'fullName' | 'preferredName' | 'bio' | 'notificationEmail' | 'notificationInApp'>>) => void;
  requestAccountClosure: (reason: string) => void;
  // Categories
  addCategory: (name: string, description: string) => void;
  deleteCategory: (id: string) => void;
  // Books & Chapters
  saveBook: (book: Omit<Book, 'id' | 'createdAt' | 'chapters'> & { id?: string; chapters?: BookChapter[] }) => void;
  setBookStatus: (bookId: string, status: ContentStatus) => void;
  addBookChapter: (bookId: string, chapter: Omit<BookChapter, 'id' | 'bookId' | 'order'>) => void;
  deleteBookChapter: (bookId: string, chapterId: string) => void;
  // Teachings
  saveTeaching: (teaching: Omit<Teaching, 'id' | 'createdAt'> & { id?: string }) => void;
  setTeachingStatus: (id: string, status: ContentStatus) => void;
  // Resources
  saveResource: (resource: Omit<ResourceItem, 'id' | 'createdAt'> & { id?: string }) => void;
  setResourceStatus: (id: string, status: ContentStatus) => void;
  // Pathways
  savePathway: (pathway: Omit<LearningPathway, 'id' | 'order'> & { id?: string }) => void;
  togglePathwayAudience: (pathwayId: string, assignToAll: boolean) => void;
  togglePathwayMember: (pathwayId: string, memberId: string) => void;
  reorderPathwayItem: (pathwayId: string, itemId: string, direction: 'up' | 'down') => void;
  togglePathwayItemRequired: (pathwayId: string, itemId: string) => void;
  removePathwayItem: (pathwayId: string, itemId: string) => void;
  addPathwayItem: (pathwayId: string, itemType: PathwayItemType, itemRefId: string, isRequired: boolean) => void;
  // Progress
  markItemCompleted: (
    itemType: PathwayItemType,
    itemId: string,
    method?: 'self_confirmed' | 'reflection_submitted' | 'assessment_passed' | 'assignment_submitted'
  ) => void;
  toggleItemCompleted: (itemType: PathwayItemType, itemId: string) => void;
  // Reflections
  saveReflection: (data: {
    id?: string;
    linkedType: Reflection['linkedType'];
    linkedId?: string;
    linkedTitle?: string;
    prompt?: string;
    content: string;
    visibility: ReflectionVisibility;
  }) => void;
  deleteReflection: (id: string) => void;
  addReflectionFeedback: (reflectionId: string, feedback: string) => void;
  // Assignments & Submissions
  saveAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt'> & { id?: string }) => void;
  setAssignmentStatus: (id: string, status: ContentStatus) => void;
  submitAssignment: (assignmentId: string, responseText: string, fileName?: string) => void;
  reviewSubmission: (submissionId: string, status: SubmissionStatus, feedback: string) => void;
  // Assessments
  saveAssessment: (assessment: Omit<Assessment, 'id'> & { id?: string }) => void;
  recordAttempt: (assessmentId: string, score: number, passed: boolean) => void;
  // Sessions & Announcements
  saveSession: (session: Omit<MentorshipSession, 'id'> & { id?: string }) => void;
  deleteSession: (id: string) => void;
  saveAnnouncement: (ann: Omit<Announcement, 'id' | 'publishedAt'> & { id?: string }) => void;
  // Notifications & Support
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  submitSupportMessage: (data: { senderName: string; senderEmail: string; subject: string; message: string; source: 'public_contact' | 'member_help' }) => void;
  // Settings & Reset
  updateSettings: (patch: Partial<PlatformSettings>) => void;
  resetDemoState: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadInitialState(): PlatformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_STATE;
    const parsed = JSON.parse(raw) as PlatformState;
    if (!parsed || !parsed.settings || !parsed.books) return SEED_STATE;
    return parsed;
  } catch {
    return SEED_STATE;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlatformState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in preview mode
    }
  }, [state]);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const isFounder = currentUser?.role === 'founder' && currentUser.status === 'active';
  const isAdmin =
    (currentUser?.role === 'founder' || currentUser?.role === 'content_admin') &&
    currentUser.status === 'active';
  const isMember =
    !!currentUser &&
    ['member', 'content_admin', 'founder'].includes(currentUser.role) &&
    currentUser.status === 'active';

  const appendLog = (prev: PlatformState, action: string, target: string) => ({
    id: uid('log'),
    actorName:
      prev.users.find((u) => u.id === prev.currentUserId)?.fullName ?? 'System',
    action,
    target,
    createdAt: new Date().toISOString(),
  });

  const signInByEmail = (email: string) => {
    const cleaned = email.trim().toLowerCase();
    const user = state.users.find((u) => u.email.toLowerCase() === cleaned);
    if (!user) {
      return { ok: false, error: 'No account matches that email address in Preview Mode. Try one of the quick preview options below.' };
    }
    if (user.status === 'deactivated' || user.status === 'rejected') {
      return { ok: false, error: 'This account is currently deactivated. Contact the founder to enquire about reactivation.' };
    }
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    return { ok: true, user };
  };

  const signInAsDemo = (role: 'member' | 'founder') => {
    const targetId = role === 'founder' ? 'user_founder' : 'user_member_1';
    setState((prev) => ({ ...prev, currentUserId: targetId }));
  };

  const signOut = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
  };

  const registerOpenMember = (fullName: string, email: string) => {
    const newUser: UserProfile = {
      id: uid('user'),
      fullName: fullName.trim(),
      preferredName: fullName.trim().split(' ')[0],
      email: email.trim().toLowerCase(),
      role: 'member',
      status: 'active',
      joinedAt: new Date().toISOString(),
      notificationEmail: true,
      notificationInApp: true,
    };
    setState((prev) => ({
      ...prev,
      currentUserId: newUser.id,
      users: [newUser, ...prev.users],
      notifications: [
        {
          id: uid('not'),
          recipientId: newUser.id,
          type: 'system',
          message: 'Welcome to The Trailblazers. Your continuous learning journey starts at your own pace.',
          linkPath: '/portal',
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
      auditLogs: [appendLog(prev, 'Open registration activated member', newUser.fullName), ...prev.auditLogs],
    }));
    return newUser;
  };

  const submitApplication: StoreContextValue['submitApplication'] = (data) => {
    setState((prev) => ({
      ...prev,
      applications: [
        {
          id: uid('app'),
          fullName: data.fullName.trim(),
          email: data.email.trim(),
          reason: data.reason.trim(),
          howFound: data.howFound?.trim(),
          status: 'pending',
          submittedAt: new Date().toISOString(),
        },
        ...prev.applications,
      ],
    }));
  };

  const reviewApplication: StoreContextValue['reviewApplication'] = (appId, status, notes) => {
    setState((prev) => {
      const app = prev.applications.find((a) => a.id === appId);
      if (!app) return prev;
      const updatedApps = prev.applications.map((a) =>
        a.id === appId
          ? { ...a, status, reviewNotes: notes, decisionDate: new Date().toISOString() }
          : a
      );
      let updatedUsers = prev.users;
      let updatedNotifications = prev.notifications;
      if (status === 'active' && !prev.users.some((u) => u.email.toLowerCase() === app.email.toLowerCase())) {
        const newUser: UserProfile = {
          id: uid('user'),
          fullName: app.fullName,
          preferredName: app.fullName.split(' ')[0],
          email: app.email.toLowerCase(),
          role: 'member',
          status: 'active',
          joinedAt: new Date().toISOString(),
          notificationEmail: true,
          notificationInApp: true,
        };
        updatedUsers = [newUser, ...prev.users];
        updatedNotifications = [
          {
            id: uid('not'),
            recipientId: newUser.id,
            type: 'system',
            message: 'Your membership application has been approved. Welcome to The Trailblazers.',
            linkPath: '/portal',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ];
      }
      return {
        ...prev,
        applications: updatedApps,
        users: updatedUsers,
        notifications: updatedNotifications,
        auditLogs: [
          appendLog(prev, status === 'active' ? 'Approved application' : 'Declined application', app.fullName),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const updateUserStatus = (userId: string, status: AccountStatus) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      if (!target) return prev;
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, status } : u)),
        auditLogs: [appendLog(prev, `Changed member status to ${status}`, target.fullName), ...prev.auditLogs],
      };
    });
  };

  const updateUserRole = (userId: string, role: Extract<UserRole, 'member' | 'content_admin'>) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      if (!target || target.role === 'founder') return prev;
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
        auditLogs: [appendLog(prev, `Updated role to ${role}`, target.fullName), ...prev.auditLogs],
      };
    });
  };

  const updateCurrentUserProfile: StoreContextValue['updateCurrentUserProfile'] = (patch) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId ? { ...u, ...patch } : u
      ),
    }));
  };

  const requestAccountClosure = (reason: string) => {
    setState((prev) => {
      const user = prev.users.find((u) => u.id === prev.currentUserId);
      if (!user) return prev;
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === user.id ? { ...u, closureRequested: true, closureReason: reason } : u
        ),
        auditLogs: [appendLog(prev, 'Requested account closure', user.fullName), ...prev.auditLogs],
      };
    });
  };

  const addCategory = (name: string, description: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setState((prev) => ({
      ...prev,
      categories: [...prev.categories, { id: uid('cat'), name: name.trim(), slug, description: description.trim() }],
      auditLogs: [appendLog(prev, 'Added category', name.trim()), ...prev.auditLogs],
    }));
  };

  const deleteCategory = (id: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
    }));
  };

  const saveBook: StoreContextValue['saveBook'] = (bookInput) => {
    setState((prev) => {
      if (bookInput.id) {
        return {
          ...prev,
          books: prev.books.map((b) =>
            b.id === bookInput.id ? { ...b, ...bookInput, chapters: bookInput.chapters ?? b.chapters } : b
          ),
          auditLogs: [appendLog(prev, 'Updated book', bookInput.title), ...prev.auditLogs],
        };
      }
      const newBook: Book = {
        ...bookInput,
        id: uid('book'),
        chapters: bookInput.chapters ?? [],
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        books: [newBook, ...prev.books],
        auditLogs: [appendLog(prev, 'Created book', newBook.title), ...prev.auditLogs],
      };
    });
  };

  const setBookStatus = (bookId: string, status: ContentStatus) => {
    setState((prev) => {
      const book = prev.books.find((b) => b.id === bookId);
      return {
        ...prev,
        books: prev.books.map((b) => (b.id === bookId ? { ...b, status } : b)),
        auditLogs: [appendLog(prev, `Set book ${status}`, book?.title ?? bookId), ...prev.auditLogs],
      };
    });
  };

  const addBookChapter = (bookId: string, chapter: Omit<BookChapter, 'id' | 'bookId' | 'order'>) => {
    setState((prev) => ({
      ...prev,
      books: prev.books.map((b) =>
        b.id === bookId
          ? {
              ...b,
              chapters: [
                ...b.chapters,
                { ...chapter, id: uid('ch'), bookId, order: b.chapters.length + 1 },
              ],
            }
          : b
      ),
      auditLogs: [appendLog(prev, 'Added book chapter', chapter.title), ...prev.auditLogs],
    }));
  };

  const deleteBookChapter = (bookId: string, chapterId: string) => {
    setState((prev) => ({
      ...prev,
      books: prev.books.map((b) =>
        b.id === bookId
          ? {
              ...b,
              chapters: b.chapters
                .filter((c) => c.id !== chapterId)
                .map((c, i) => ({ ...c, order: i + 1 })),
            }
          : b
      ),
    }));
  };

  const saveTeaching: StoreContextValue['saveTeaching'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          teachings: prev.teachings.map((t) =>
            t.id === input.id ? { ...t, ...input, isPlaceholderUrl: !input.url.trim() } : t
          ),
          auditLogs: [appendLog(prev, `Updated ${input.type} teaching`, input.title), ...prev.auditLogs],
        };
      }
      const newTeaching: Teaching = {
        ...input,
        id: uid(input.type === 'spotify' ? 'sp' : 'yt'),
        isPlaceholderUrl: !input.url.trim(),
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        teachings: [newTeaching, ...prev.teachings],
        auditLogs: [appendLog(prev, `Added ${input.type} teaching`, input.title), ...prev.auditLogs],
      };
    });
  };

  const setTeachingStatus = (id: string, status: ContentStatus) => {
    setState((prev) => {
      const t = prev.teachings.find((item) => item.id === id);
      return {
        ...prev,
        teachings: prev.teachings.map((item) => (item.id === id ? { ...item, status } : item)),
        auditLogs: [appendLog(prev, `Set teaching ${status}`, t?.title ?? id), ...prev.auditLogs],
      };
    });
  };

  const saveResource: StoreContextValue['saveResource'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          resources: prev.resources.map((r) => (r.id === input.id ? { ...r, ...input } : r)),
          auditLogs: [appendLog(prev, 'Updated resource', input.title), ...prev.auditLogs],
        };
      }
      const newRes: ResourceItem = {
        ...input,
        id: uid('res'),
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        resources: [newRes, ...prev.resources],
        auditLogs: [appendLog(prev, 'Added resource', newRes.title), ...prev.auditLogs],
      };
    });
  };

  const setResourceStatus = (id: string, status: ContentStatus) => {
    setState((prev) => {
      const r = prev.resources.find((item) => item.id === id);
      return {
        ...prev,
        resources: prev.resources.map((item) => (item.id === id ? { ...item, status } : item)),
        auditLogs: [appendLog(prev, `Set resource ${status}`, r?.title ?? id), ...prev.auditLogs],
      };
    });
  };

  const savePathway: StoreContextValue['savePathway'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          pathways: prev.pathways.map((p) => (p.id === input.id ? { ...p, ...input } : p)),
          auditLogs: [appendLog(prev, 'Updated pathway', input.title), ...prev.auditLogs],
        };
      }
      const newPathway: LearningPathway = {
        ...input,
        id: uid('path'),
        order: prev.pathways.length + 1,
      };
      return {
        ...prev,
        pathways: [...prev.pathways, newPathway],
        auditLogs: [appendLog(prev, 'Created pathway', newPathway.title), ...prev.auditLogs],
      };
    });
  };

  const togglePathwayAudience = (pathwayId: string, assignToAll: boolean) => {
    setState((prev) => {
      const target = prev.pathways.find((p) => p.id === pathwayId);
      return {
        ...prev,
        pathways: prev.pathways.map((p) => (p.id === pathwayId ? { ...p, assignToAll } : p)),
        auditLogs: [
          appendLog(
            prev,
            assignToAll ? 'Assigned pathway to all members' : 'Switched pathway to selected members',
            target?.title ?? pathwayId
          ),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const togglePathwayMember = (pathwayId: string, memberId: string) => {
    setState((prev) => ({
      ...prev,
      pathways: prev.pathways.map((p) => {
        if (p.id !== pathwayId) return p;
        const exists = p.assignedMemberIds.includes(memberId);
        return {
          ...p,
          assignedMemberIds: exists
            ? p.assignedMemberIds.filter((id) => id !== memberId)
            : [...p.assignedMemberIds, memberId],
        };
      }),
    }));
  };

  const reorderPathwayItem = (pathwayId: string, itemId: string, direction: 'up' | 'down') => {
    setState((prev) => ({
      ...prev,
      pathways: prev.pathways.map((p) => {
        if (p.id !== pathwayId) return p;
        const sorted = [...p.items].sort((a, b) => a.order - b.order);
        const idx = sorted.findIndex((i) => i.id === itemId);
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (idx === -1 || swapIdx < 0 || swapIdx >= sorted.length) return p;
        [sorted[idx], sorted[swapIdx]] = [sorted[swapIdx], sorted[idx]];
        return { ...p, items: sorted.map((it, i) => ({ ...it, order: i + 1 })) };
      }),
    }));
  };

  const togglePathwayItemRequired = (pathwayId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      pathways: prev.pathways.map((p) =>
        p.id === pathwayId
          ? {
              ...p,
              items: p.items.map((it) =>
                it.id === itemId ? { ...it, isRequired: !it.isRequired } : it
              ),
            }
          : p
      ),
    }));
  };

  const removePathwayItem = (pathwayId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      pathways: prev.pathways.map((p) =>
        p.id === pathwayId
          ? {
              ...p,
              items: p.items
                .filter((it) => it.id !== itemId)
                .map((it, i) => ({ ...it, order: i + 1 })),
            }
          : p
      ),
    }));
  };

  const addPathwayItem = (
    pathwayId: string,
    itemType: PathwayItemType,
    itemRefId: string,
    isRequired: boolean
  ) => {
    setState((prev) => ({
      ...prev,
      pathways: prev.pathways.map((p) => {
        if (p.id !== pathwayId) return p;
        const newItem: PathwayItem = {
          id: uid('pi'),
          itemType,
          itemRefId,
          order: p.items.length + 1,
          isRequired,
        };
        return { ...p, items: [...p.items, newItem] };
      }),
    }));
  };

  const markItemCompleted: StoreContextValue['markItemCompleted'] = (
    itemType,
    itemId,
    method = 'self_confirmed'
  ) => {
    setState((prev) => {
      if (!prev.currentUserId) return prev;
      const now = new Date().toISOString();
      const exists = prev.progress.find(
        (r) => r.memberId === prev.currentUserId && r.itemType === itemType && r.itemId === itemId
      );
      if (exists) {
        return {
          ...prev,
          progress: prev.progress.map((r) =>
            r.id === exists.id
              ? { ...r, status: 'completed', confirmationMethod: method, completedAt: now, lastActivityAt: now }
              : r
          ),
        };
      }
      return {
        ...prev,
        progress: [
          ...prev.progress,
          {
            id: uid('prg'),
            memberId: prev.currentUserId,
            itemType,
            itemId,
            status: 'completed',
            confirmationMethod: method,
            completedAt: now,
            lastActivityAt: now,
          },
        ],
      };
    });
  };

  const toggleItemCompleted = (itemType: PathwayItemType, itemId: string) => {
    setState((prev) => {
      if (!prev.currentUserId) return prev;
      const existing = prev.progress.find(
        (r) => r.memberId === prev.currentUserId && r.itemType === itemType && r.itemId === itemId
      );
      if (existing && existing.status === 'completed') {
        return {
          ...prev,
          progress: prev.progress.filter((r) => r.id !== existing.id),
        };
      }
      const now = new Date().toISOString();
      return {
        ...prev,
        progress: [
          ...prev.progress.filter((r) => r.id !== existing?.id),
          {
            id: uid('prg'),
            memberId: prev.currentUserId,
            itemType,
            itemId,
            status: 'completed',
            confirmationMethod: 'self_confirmed',
            completedAt: now,
            lastActivityAt: now,
          },
        ],
      };
    });
  };

  const saveReflection: StoreContextValue['saveReflection'] = (data) => {
    setState((prev) => {
      if (!prev.currentUserId) return prev;
      const now = new Date().toISOString();
      if (data.id) {
        return {
          ...prev,
          reflections: prev.reflections.map((r) =>
            r.id === data.id ? { ...r, content: data.content, visibility: data.visibility, updatedAt: now } : r
          ),
        };
      }
      const newRef: Reflection = {
        id: uid('ref'),
        memberId: prev.currentUserId,
        linkedType: data.linkedType,
        linkedId: data.linkedId,
        linkedTitle: data.linkedTitle,
        prompt: data.prompt,
        content: data.content,
        visibility: data.visibility,
        createdAt: now,
        updatedAt: now,
      };
      return {
        ...prev,
        reflections: [newRef, ...prev.reflections],
      };
    });
  };

  const deleteReflection = (id: string) => {
    setState((prev) => ({
      ...prev,
      reflections: prev.reflections.filter((r) => r.id !== id),
    }));
  };

  const addReflectionFeedback = (reflectionId: string, feedback: string) => {
    setState((prev) => {
      const ref = prev.reflections.find((r) => r.id === reflectionId);
      if (!ref || ref.visibility === 'private') return prev; // Enforce strict privacy
      return {
        ...prev,
        reflections: prev.reflections.map((r) =>
          r.id === reflectionId ? { ...r, founderFeedback: feedback, updatedAt: new Date().toISOString() } : r
        ),
        notifications: [
          {
            id: uid('not'),
            recipientId: ref.memberId,
            type: 'feedback',
            message: `Founder responded to your shared reflection${ref.linkedTitle ? ` on "${ref.linkedTitle}"` : ''}.`,
            linkPath: '/portal/reflections',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
        auditLogs: [appendLog(prev, 'Added reflection feedback', ref.linkedTitle ?? 'Shared reflection'), ...prev.auditLogs],
      };
    });
  };

  const saveAssignment: StoreContextValue['saveAssignment'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          assignments: prev.assignments.map((a) => (a.id === input.id ? { ...a, ...input } : a)),
          auditLogs: [appendLog(prev, 'Updated assignment', input.title), ...prev.auditLogs],
        };
      }
      const newAsg: Assignment = { ...input, id: uid('asg'), createdAt: new Date().toISOString() };
      const memberIds = prev.users.filter((u) => u.role === 'member' && u.status === 'active').map((u) => u.id);
      return {
        ...prev,
        assignments: [newAsg, ...prev.assignments],
        notifications: [
          ...memberIds.map((mId) => ({
            id: uid('not'),
            recipientId: mId,
            type: 'assignment' as const,
            message: `New assignment available: ${newAsg.title}`,
            linkPath: '/portal/assignments',
            isRead: false,
            createdAt: new Date().toISOString(),
          })),
          ...prev.notifications,
        ],
        auditLogs: [appendLog(prev, 'Created assignment', newAsg.title), ...prev.auditLogs],
      };
    });
  };

  const setAssignmentStatus = (id: string, status: ContentStatus) => {
    setState((prev) => {
      const a = prev.assignments.find((x) => x.id === id);
      return {
        ...prev,
        assignments: prev.assignments.map((x) => (x.id === id ? { ...x, status } : x)),
        auditLogs: [appendLog(prev, `Set assignment ${status}`, a?.title ?? id), ...prev.auditLogs],
      };
    });
  };

  const submitAssignment = (assignmentId: string, responseText: string, fileName?: string) => {
    setState((prev) => {
      if (!prev.currentUserId) return prev;
      const now = new Date().toISOString();
      const existing = prev.submissions.find(
        (s) => s.assignmentId === assignmentId && s.memberId === prev.currentUserId
      );
      const updatedSubmissions = existing
        ? prev.submissions.map((s) =>
            s.id === existing.id
              ? { ...s, responseText, fileName: fileName ?? s.fileName, status: 'submitted' as SubmissionStatus, submittedAt: now }
              : s
          )
        : [
            {
              id: uid('sub'),
              assignmentId,
              memberId: prev.currentUserId,
              responseText,
              fileName,
              status: 'submitted' as SubmissionStatus,
              submittedAt: now,
            },
            ...prev.submissions,
          ];
      return {
        ...prev,
        submissions: updatedSubmissions,
        progress: [
          ...prev.progress.filter(
            (r) => !(r.memberId === prev.currentUserId && r.itemType === 'assignment' && r.itemId === assignmentId)
          ),
          {
            id: uid('prg'),
            memberId: prev.currentUserId,
            itemType: 'assignment',
            itemId: assignmentId,
            status: 'completed',
            confirmationMethod: 'assignment_submitted',
            completedAt: now,
            lastActivityAt: now,
          },
        ],
      };
    });
  };

  const reviewSubmission = (submissionId: string, status: SubmissionStatus, feedback: string) => {
    setState((prev) => {
      const sub = prev.submissions.find((s) => s.id === submissionId);
      if (!sub) return prev;
      const asg = prev.assignments.find((a) => a.id === sub.assignmentId);
      return {
        ...prev,
        submissions: prev.submissions.map((s) =>
          s.id === submissionId
            ? { ...s, status, founderFeedback: feedback, reviewedAt: new Date().toISOString() }
            : s
        ),
        notifications: [
          {
            id: uid('not'),
            recipientId: sub.memberId,
            type: 'feedback',
            message: `Feedback received on "${asg?.title ?? 'assignment'}"`,
            linkPath: '/portal/assignments',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
        auditLogs: [appendLog(prev, 'Reviewed submission', asg?.title ?? submissionId), ...prev.auditLogs],
      };
    });
  };

  const saveAssessment: StoreContextValue['saveAssessment'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          assessments: prev.assessments.map((a) => (a.id === input.id ? { ...a, ...input } : a)),
        };
      }
      return {
        ...prev,
        assessments: [{ ...input, id: uid('quiz') }, ...prev.assessments],
        auditLogs: [appendLog(prev, 'Created assessment', input.title), ...prev.auditLogs],
      };
    });
  };

  const recordAttempt = (assessmentId: string, score: number, passed: boolean) => {
    setState((prev) => {
      if (!prev.currentUserId) return prev;
      return {
        ...prev,
        attempts: [
          {
            id: uid('att'),
            assessmentId,
            memberId: prev.currentUserId,
            score,
            passed,
            attemptedAt: new Date().toISOString(),
          },
          ...prev.attempts,
        ],
      };
    });
  };

  const saveSession: StoreContextValue['saveSession'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          sessions: prev.sessions.map((s) => (s.id === input.id ? { ...s, ...input } : s)),
        };
      }
      const newSes: MentorshipSession = { ...input, id: uid('ses') };
      const memberIds = prev.users.filter((u) => u.role === 'member' && u.status === 'active').map((u) => u.id);
      return {
        ...prev,
        sessions: [newSes, ...prev.sessions],
        notifications: [
          ...memberIds.map((mId) => ({
            id: uid('not'),
            recipientId: mId,
            type: 'session' as const,
            message: `Mentorship session scheduled: ${newSes.title}`,
            linkPath: '/portal/sessions',
            isRead: false,
            createdAt: new Date().toISOString(),
          })),
          ...prev.notifications,
        ],
        auditLogs: [appendLog(prev, 'Scheduled mentorship session', newSes.title), ...prev.auditLogs],
      };
    });
  };

  const deleteSession = (id: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== id),
    }));
  };

  const saveAnnouncement: StoreContextValue['saveAnnouncement'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          announcements: prev.announcements.map((a) => (a.id === input.id ? { ...a, ...input } : a)),
        };
      }
      const newAnn: Announcement = {
        ...input,
        id: uid('ann'),
        publishedAt: new Date().toISOString(),
      };
      const memberIds = prev.users.filter((u) => u.role === 'member' && u.status === 'active').map((u) => u.id);
      return {
        ...prev,
        announcements: [newAnn, ...prev.announcements],
        notifications:
          newAnn.status === 'published'
            ? [
                ...memberIds.map((mId) => ({
                  id: uid('not'),
                  recipientId: mId,
                  type: 'announcement' as const,
                  message: `Announcement: ${newAnn.title}`,
                  linkPath: '/portal/announcements',
                  isRead: false,
                  createdAt: new Date().toISOString(),
                })),
                ...prev.notifications,
              ]
            : prev.notifications,
        auditLogs: [appendLog(prev, 'Posted announcement', newAnn.title), ...prev.auditLogs],
      };
    });
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.recipientId === prev.currentUserId ? { ...n, isRead: true } : n
      ),
    }));
  };

  const submitSupportMessage: StoreContextValue['submitSupportMessage'] = (data) => {
    setState((prev) => ({
      ...prev,
      supportMessages: [
        { ...data, id: uid('sup'), createdAt: new Date().toISOString() },
        ...prev.supportMessages,
      ],
    }));
  };

  const updateSettings: StoreContextValue['updateSettings'] = (patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
      auditLogs: [appendLog(prev, 'Updated platform settings', Object.keys(patch).join(', ')), ...prev.auditLogs],
    }));
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(SEED_STATE);
  };

  return (
    <StoreContext.Provider
      value={{
        state,
        currentUser,
        isAdmin,
        isFounder,
        isMember,
        signInByEmail,
        signInAsDemo,
        signOut,
        registerOpenMember,
        submitApplication,
        reviewApplication,
        updateUserStatus,
        updateUserRole,
        updateCurrentUserProfile,
        requestAccountClosure,
        addCategory,
        deleteCategory,
        saveBook,
        setBookStatus,
        addBookChapter,
        deleteBookChapter,
        saveTeaching,
        setTeachingStatus,
        saveResource,
        setResourceStatus,
        savePathway,
        togglePathwayAudience,
        togglePathwayMember,
        reorderPathwayItem,
        togglePathwayItemRequired,
        removePathwayItem,
        addPathwayItem,
        markItemCompleted,
        toggleItemCompleted,
        saveReflection,
        deleteReflection,
        addReflectionFeedback,
        saveAssignment,
        setAssignmentStatus,
        submitAssignment,
        reviewSubmission,
        saveAssessment,
        recordAttempt,
        saveSession,
        deleteSession,
        saveAnnouncement,
        markNotificationRead,
        markAllNotificationsRead,
        submitSupportMessage,
        updateSettings,
        resetDemoState,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
