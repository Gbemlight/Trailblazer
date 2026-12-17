export type UserRole =
  | 'visitor'
  | 'applicant'
  | 'member'
  | 'content_admin'
  | 'founder';

export type AccountStatus =
  | 'pending'
  | 'active'
  | 'paused'
  | 'deactivated'
  | 'rejected';

export type ContentStatus = 'draft' | 'published' | 'archived';

export type TeachingType = 'spotify' | 'youtube';

export type ReflectionVisibility =
  | 'private'
  | 'visible_to_founder'
  | 'submitted_for_review';

export type CompletionRequirement =
  | 'confirmation_only'
  | 'reflection_required'
  | 'assessment_required'
  | 'assignment_required';

export type AdmissionMode =
  | 'open_registration'
  | 'application_approval'
  | 'invitation_only';

export type SubmissionStatus =
  | 'submitted'
  | 'needs_revision'
  | 'reviewed'
  | 'completed';

export interface UserProfile {
  id: string;
  fullName: string;
  preferredName?: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  bio?: string;
  joinedAt: string;
  notificationEmail: boolean;
  notificationInApp: boolean;
  closureRequested?: boolean;
  closureReason?: string;
}

export interface MembershipApplication {
  id: string;
  fullName: string;
  email: string;
  reason: string;
  howFound?: string;
  status: AccountStatus;
  reviewNotes?: string;
  submittedAt: string;
  decisionDate?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface BookChapter {
  id: string;
  bookId: string;
  title: string;
  order: number;
  summary: string;
  contentPreview: string;
  reflectionPrompt: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  description: string;
  categoryId: string;
  coverAccent: 'navy' | 'gold' | 'sage' | 'charcoal';
  coverNote: string;
  coverImageUrl?: string;
  publicPreview: boolean;
  allowDownload: boolean;
  completionRequirement: CompletionRequirement;
  status: ContentStatus;
  copyrightNotice: string;
  chapters: BookChapter[];
  createdAt: string;
}

export interface Teaching {
  id: string;
  type: TeachingType;
  title: string;
  url: string;
  description: string;
  categoryId: string;
  playlistName?: string;
  durationLabel?: string;
  transcriptNotes?: string;
  reflectionPrompt?: string;
  completionRequirement: CompletionRequirement;
  status: ContentStatus;
  isPlaceholderUrl?: boolean;
  createdAt: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  fileType: string;
  allowDownload: boolean;
  status: ContentStatus;
  createdAt: string;
}

export type PathwayItemType =
  | 'book'
  | 'chapter'
  | 'spotify'
  | 'youtube'
  | 'assignment';

export interface PathwayItem {
  id: string;
  itemType: PathwayItemType;
  itemRefId: string;
  order: number;
  isRequired: boolean;
}

export interface LearningPathway {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  order: number;
  isActive: boolean;
  assignToAll: boolean;
  assignedMemberIds: string[];
  items: PathwayItem[];
}

export interface Assignment {
  id: string;
  title: string;
  instructions: string;
  linkedContentLabel?: string;
  submissionType: 'text' | 'file' | 'both';
  dueDate?: string;
  requiresReview: boolean;
  status: ContentStatus;
  createdAt: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  memberId: string;
  responseText: string;
  fileName?: string;
  status: SubmissionStatus;
  founderFeedback?: string;
  submittedAt: string;
  reviewedAt?: string;
}

export interface Reflection {
  id: string;
  memberId: string;
  linkedType: 'general' | 'book' | 'chapter' | 'spotify' | 'youtube';
  linkedId?: string;
  linkedTitle?: string;
  prompt?: string;
  content: string;
  visibility: ReflectionVisibility;
  founderFeedback?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Assessment {
  id: string;
  title: string;
  linkedType: 'book' | 'chapter' | 'spotify' | 'youtube';
  linkedId: string;
  linkedTitle: string;
  passingScore: number;
  questions: AssessmentQuestion[];
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  memberId: string;
  score: number;
  passed: boolean;
  attemptedAt: string;
}

export interface ProgressRecord {
  id: string;
  memberId: string;
  itemType: PathwayItemType;
  itemId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  confirmationMethod: 'self_confirmed' | 'reflection_submitted' | 'assessment_passed' | 'assignment_submitted';
  completedAt?: string;
  lastActivityAt: string;
}

export interface MentorshipSession {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  timezone: string;
  meetingLink: string;
  materialsNotes?: string;
  isVisible: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  audience: string;
  status: ContentStatus;
  publishedAt: string;
}

export interface NotificationItem {
  id: string;
  recipientId: string;
  type: 'assignment' | 'feedback' | 'announcement' | 'session' | 'system';
  message: string;
  linkPath?: string;
  isRead: boolean;
  createdAt: string;
}

export interface SupportMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  source: 'public_contact' | 'member_help';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorName: string;
  action: string;
  target: string;
  createdAt: string;
}

export interface PlatformSettings {
  platformName: string;
  tagline: string;
  heroHeadline: string;
  positioningStatement: string;
  founderName: string;
  founderShortTitle: string;
  founderBio: string;
  vision: string;
  mission: string;
  contactEmail: string;
  spotifyChannelUrl: string;
  youtubeChannelUrl: string;
  admissionMode: AdmissionMode;
  defaultReflectionVisibility: ReflectionVisibility;
  membershipFeeStatus: string;
  notificationChannels: {
    inApp: boolean;
    email: boolean;
  };
  brandStatusNote: string;
}

export interface PlatformState {
  currentUserId: string | null;
  users: UserProfile[];
  applications: MembershipApplication[];
  categories: Category[];
  books: Book[];
  teachings: Teaching[];
  resources: ResourceItem[];
  pathways: LearningPathway[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  reflections: Reflection[];
  assessments: Assessment[];
  attempts: AssessmentAttempt[];
  progress: ProgressRecord[];
  sessions: MentorshipSession[];
  announcements: Announcement[];
  notifications: NotificationItem[];
  supportMessages: SupportMessage[];
  auditLogs: AuditLog[];
  settings: PlatformSettings;
}
