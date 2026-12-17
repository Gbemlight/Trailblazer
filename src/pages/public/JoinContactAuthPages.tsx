import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  ArrowRight,
  Lock,
  ShieldCheck,
  UserCheck,
  KeyRound,
  Info,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import {
  Badge,
  SectionHeading,
  inputClass,
  labelClass,
  primaryBtnClass,
  goldBtnClass,
} from '../../components/ui';

export const JoinPage: React.FC = () => {
  const { state, submitApplication, registerOpenMember } = useStore();
  const navigate = useNavigate();
  const mode = state.settings.admissionMode;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [howFound, setHowFound] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    if (mode === 'open_registration') {
      registerOpenMember(fullName, email);
      navigate('/portal');
      return;
    }
    submitApplication({ fullName, email, reason, howFound });
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Badge tone="gold">
            Admission Mode:{' '}
            {mode === 'open_registration'
              ? 'Open Registration'
              : mode === 'invitation_only'
                ? 'Invitation Only'
                : 'Application & Approval'}
          </Badge>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#14243A] sm:text-4xl">
            Join The Trailblazers
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#525F70]">
            This admission form adapts live to the setting selected by the founder inside{' '}
            <strong>Admin → Platform Settings</strong>. No payment checkout is active until pricing is confirmed.
          </p>

          <div className="mt-8 space-y-3 rounded-2xl border border-[#14243A]/10 bg-white p-5 text-xs text-[#4C596A]">
            <p className="font-semibold text-[#14243A]">Before you apply:</p>
            <p>• Continuous membership — no graduation date or closing cohort.</p>
            <p>• Learn directly from Oluwaferanmi Famawode (PD) across books, Spotify, and YouTube.</p>
            <p>• Your reflections remain private by default.</p>
            <p>• Fee status: <span className="font-semibold">{state.settings.membershipFeeStatus}</span>.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-3xl border border-[#7C8D74]/30 bg-white p-8 text-center sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6EBE3] text-[#3F5239]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#14243A]">
                {mode === 'invitation_only' ? 'Enquiry Received' : 'Application Submitted'}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#525F70]">
                Thank you, <strong>{fullName}</strong>. Your submission now appears inside{' '}
                <strong>Founder / Admin → Members &amp; Applications</strong> for live review in this preview.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/" className={primaryBtnClass}>Return Home</Link>
                <Link to="/sign-in" className="inline-flex items-center justify-center rounded-xl border border-[#14243A]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#14243A]">
                  Sign In Preview
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-[#14243A]/10 bg-white p-7 shadow-sm sm:p-9"
            >
              <h2 className="font-display text-xl font-bold text-[#14243A]">
                {mode === 'open_registration'
                  ? 'Create Your Member Account'
                  : mode === 'invitation_only'
                    ? 'Request an Invitation Enquiry'
                    : 'Membership Application'}
              </h2>
              <div>
                <label className={labelClass} htmlFor="join-name">Full Name</label>
                <input
                  id="join-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="join-email">Email Address</label>
                <input
                  id="join-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              {mode !== 'open_registration' && (
                <>
                  <div>
                    <label className={labelClass} htmlFor="join-reason">
                      Why would you like to join The Trailblazers?
                    </label>
                    <textarea
                      id="join-reason"
                      required
                      rows={4}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Share briefly what drew you to this learning community..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="join-found">
                      How did you discover the founder’s work? (Optional)
                    </label>
                    <input
                      id="join-found"
                      value={howFound}
                      onChange={(e) => setHowFound(e.target.value)}
                      placeholder="e.g., Book, Spotify, YouTube, referral"
                      className={inputClass}
                    />
                  </div>
                </>
              )}
              <button type="submit" className={`${primaryBtnClass} w-full py-3`}>
                {mode === 'open_registration'
                  ? 'Activate Member Access'
                  : mode === 'invitation_only'
                    ? 'Submit Invitation Enquiry'
                    : 'Submit Application'}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-[#6C7888]">
                Already a member?{' '}
                <Link to="/sign-in" className="font-semibold text-[#14243A] hover:underline">
                  Sign in here
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { state, submitSupportMessage } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSupportMessage({
      senderName: name,
      senderEmail: email,
      subject,
      message,
      source: 'public_contact',
    });
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Reach The Trailblazers team"
        description="Questions about the platform, membership, or the founder’s work? Send a message below."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <Mail className="h-5 w-5 text-[#A67F43]" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#6C7888]">
              Contact Email (Provisional)
            </p>
            <p className="mt-1 break-all text-sm font-semibold text-[#14243A]">
              {state.settings.contactEmail}
            </p>
            <p className="mt-2 text-xs text-[#6C7888]">
              Update with the founder’s approved domain email in Admin Settings.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          {sent ? (
            <div className="rounded-2xl border border-[#7C8D74]/30 bg-white p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#3F5239]" />
              <h3 className="mt-3 font-display text-xl font-bold text-[#14243A]">Message Sent</h3>
              <p className="mt-2 text-sm text-[#525F70]">
                Thank you for reaching out. Your enquiry has been received by our team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-[#14243A]/10 bg-white p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Your Name</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Subject</label>
                <input required value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Message</label>
                <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} />
              </div>
              <button type="submit" className={primaryBtnClass}>Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const SignInPage: React.FC = () => {
  const { signInByEmail, signInAsDemo } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = signInByEmail(email);
    if (!result.ok || !result.user) {
      setError(result.error ?? 'Unable to sign in.');
      return;
    }
    navigate(result.user.role === 'founder' || result.user.role === 'content_admin' ? '/admin' : '/portal');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-[#14243A]/10 bg-white shadow-sm lg:grid lg:grid-cols-12">
        {/* Left Calm Editorial Panel */}
        <div className="flex flex-col justify-between bg-[#14243A] p-8 text-white sm:p-10 lg:col-span-5">
          <div>
            <Lock className="h-6 w-6 text-[#E5C890]" />
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight">
              Welcome back to your learning home.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Access your bookshelf, Spotify &amp; YouTube teachings, learning pathways, private reflection journal, and assignments.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.06] p-4 text-xs text-white/80">
            <p className="flex items-center gap-1.5 font-semibold text-[#E5C890]">
              <Info className="h-3.5 w-3.5" /> Interactive Preview Accounts
            </p>
            <p className="mt-1.5 leading-relaxed text-white/65">
              Choose a workspace below to sign in and explore the member or founder experience:
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  signInAsDemo('member');
                  navigate('/portal');
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#14243A] transition hover:bg-[#F3EFE7]"
              >
                <UserCheck className="h-4 w-4" />
                Enter as Active Member (Adaeze)
              </button>
              <button
                type="button"
                onClick={() => {
                  signInAsDemo('founder');
                  navigate('/admin');
                }}
                className={`${goldBtnClass} py-2.5 text-xs font-bold`}
              >
                <ShieldCheck className="h-4 w-4" />
                Enter as Founder / Super Admin (PD)
              </button>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[#14243A]">Member &amp; Admin Sign In</h2>
          <p className="mt-1.5 text-sm text-[#606D7E]">
            Use your registered email address (or try <code className="text-xs">adaeze@demo.trailblazers.example</code> or <code className="text-xs">founder@thetrailblazers.example</code>).
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                {error}
              </div>
            )}
            <div>
              <label className={labelClass} htmlFor="signin-email">Email Address</label>
              <input
                id="signin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#2E3C50]" htmlFor="signin-password">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold text-[#A67F43] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="•••••••• (optional in preview)"
                className={inputClass}
              />
            </div>
            <button type="submit" className={`${primaryBtnClass} w-full py-3`}>
              Sign In
            </button>
          </form>

          <div className="mt-6 border-t border-[#14243A]/10 pt-5 text-center text-xs text-[#606D7E]">
            Not yet a member?{' '}
            <Link to="/join" className="font-semibold text-[#14243A] hover:underline">
              Join / Enquire here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-3xl border border-[#14243A]/10 bg-white p-8 shadow-sm">
        <KeyRound className="h-6 w-6 text-[#A67F43]" />
        <h1 className="mt-4 font-display text-2xl font-bold text-[#14243A]">Reset Password</h1>
        {sent ? (
          <div className="mt-5 rounded-xl bg-[#E6EBE3] p-4 text-sm text-[#3F5239]">
            If an account exists for <strong>{email}</strong>, a password reset link has been prepared for that address.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-5 space-y-4"
          >
            <p className="text-sm text-[#606D7E]">
              Enter your account email and we’ll prepare a secure password reset link.
            </p>
            <div>
              <label className={labelClass}>Email Address</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </div>
            <button type="submit" className={`${primaryBtnClass} w-full`}>Send Reset Link</button>
          </form>
        )}
        <Link to="/sign-in" className="mt-6 block text-center text-xs font-semibold text-[#14243A] hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};
