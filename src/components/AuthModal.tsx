import React, { useState } from 'react';
import { Lock, Mail, User, X } from 'lucide-react';
import { WashiTape } from './ScrapbookArt';
import { supabase } from '../lib/supabase';

export type AuthMode = 'login' | 'signup' | 'forgot' | 'reset';

interface AuthModalProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  onModeChange,
  onClose,
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const resetMessages = () => {
    setError(null);
    setNotice(null);
  };

  const switchMode = (next: AuthMode) => {
    resetMessages();
    onModeChange(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    if (!supabase) {
      setError('Cloud authentication is not configured yet.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const { error: err } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (err) throw err;
        onSuccess?.('Signed in — loading your private planner!');
        onClose();
      } else if (mode === 'signup') {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              display_name: name.trim(),
            },
          },
        });
        if (err) throw err;

        if (data.session && data.user) {
          await supabase.from('cinema_planner_profiles').upsert({
            user_id: data.user.id,
            display_name: name.trim(),
            email: data.user.email || email.trim(),
            updated_at: new Date().toISOString(),
          });
          onSuccess?.('Account created! Welcome to your private Cinema Planner 2027.');
          onClose();
        } else {
          setNotice(
            'Account created! Please check your email inbox to confirm your account, then sign in.'
          );
        }
      } else if (mode === 'forgot') {
        const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin,
        });
        if (err) throw err;
        setNotice('Password reset link sent! Check your email inbox.');
      } else if (mode === 'reset') {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }
        const { error: err } = await supabase.auth.updateUser({ password });
        if (err) throw err;
        onSuccess?.('Password updated successfully!');
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const titleMap: Record<AuthMode, string> = {
    login: 'Sign In',
    signup: 'Create Account',
    forgot: 'Forgot Password',
    reset: 'Set New Password',
  };

  const subtitleMap: Record<AuthMode, string> = {
    login: 'Access your private Cinema Planner 2027',
    signup: 'Get your own private, cloud-saved planner',
    forgot: 'We will email you a secure reset link',
    reset: 'Choose a new password for your account',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <WashiTape variant="pink" className="absolute -top-3 left-1/2 z-10 h-5 w-24 -translate-x-1/2 -rotate-2" />
        <div className="scrap-card bg-paper p-6">
          <div className="mb-4 flex items-start justify-between gap-2 border-b border-dashed border-ink/25 pb-3">
            <div>
              <h2 className="title-shadow-pink text-2xl">{titleMap[mode]}</h2>
              <p className="mt-1 font-hand text-sm text-ink-soft">{subtitleMap[mode]}</p>
            </div>
            <button
              type="button"
              aria-label="Close sign in dialog"
              onClick={onClose}
              className="rounded-full border border-ink/30 bg-white p-1.5 hover:bg-pink/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-3 rounded-lg border-2 border-coral bg-coral-soft px-3 py-2 font-hand text-sm text-ink"
            >
              {error}
            </div>
          )}

          {notice && (
            <div
              role="status"
              className="mb-3 rounded-lg border-2 border-forest bg-sage px-3 py-2 font-hand text-sm text-ink"
            >
              {notice}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <label className="block">
                <span className="mb-1 block font-ui text-xs font-semibold text-ink">Your Name</span>
                <div className="flex items-center gap-2 rounded-lg border-2 border-ink/30 bg-white px-3 py-2 focus-within:border-ink">
                  <User className="h-4 w-4 text-ink-muted" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthika"
                    className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
                  />
                </div>
              </label>
            )}

            {mode !== 'reset' && (
              <label className="block">
                <span className="mb-1 block font-ui text-xs font-semibold text-ink">Email</span>
                <div className="flex items-center gap-2 rounded-lg border-2 border-ink/30 bg-white px-3 py-2 focus-within:border-ink">
                  <Mail className="h-4 w-4 text-ink-muted" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
                  />
                </div>
              </label>
            )}

            {(mode === 'login' || mode === 'signup' || mode === 'reset') && (
              <label className="block">
                <span className="mb-1 block font-ui text-xs font-semibold text-ink">
                  {mode === 'reset' ? 'New Password' : 'Password'}
                </span>
                <div className="flex items-center gap-2 rounded-lg border-2 border-ink/30 bg-white px-3 py-2 focus-within:border-ink">
                  <Lock className="h-4 w-4 text-ink-muted" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
                  />
                </div>
              </label>
            )}

            {mode === 'reset' && (
              <label className="block">
                <span className="mb-1 block font-ui text-xs font-semibold text-ink">Confirm Password</span>
                <div className="flex items-center gap-2 rounded-lg border-2 border-ink/30 bg-white px-3 py-2 focus-within:border-ink">
                  <Lock className="h-4 w-4 text-ink-muted" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
                  />
                </div>
              </label>
            )}

            <button
              type="submit"
              disabled={loading}
              className="scrap-card-soft mt-2 w-full bg-butter-bright py-2.5 font-ui text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              {loading
                ? 'Please wait…'
                : mode === 'login'
                ? 'Sign In'
                : mode === 'signup'
                ? 'Create My Private Planner'
                : mode === 'forgot'
                ? 'Send Reset Link'
                : 'Update Password'}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-ink/20 pt-3 font-hand text-sm text-ink-soft">
            {mode === 'login' && (
              <>
                <button type="button" onClick={() => switchMode('forgot')} className="hover:text-ink hover:underline">
                  Forgot password?
                </button>
                <button type="button" onClick={() => switchMode('signup')} className="font-bold text-forest hover:underline">
                  New here? Create account
                </button>
              </>
            )}
            {mode === 'signup' && (
              <button type="button" onClick={() => switchMode('login')} className="mx-auto font-bold text-forest hover:underline">
                Already have an account? Sign in
              </button>
            )}
            {mode === 'forgot' && (
              <button type="button" onClick={() => switchMode('login')} className="mx-auto font-bold text-forest hover:underline">
                ← Back to sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
