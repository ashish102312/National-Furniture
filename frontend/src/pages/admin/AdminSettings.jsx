import { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function AdminSettings() {
  const { admin } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newEmail, setNewEmail] = useState(admin?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    if (newPassword && newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.updateAdminCredentials({
        currentPassword,
        newEmail: newEmail.trim() || undefined,
        newPassword: newPassword || undefined,
      });
      if (res?.data?.token) {
        localStorage.setItem('nfi_admin_token', res.data.token);
      }
      setStatus({ type: 'success', message: res.message || 'Credentials updated successfully.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to update credentials.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="pb-5 border-b border-hairline">
        <p className="eyebrow text-teak">Account Security</p>
        <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
          Admin Credentials &amp; Security
        </h2>
        <p className="text-sm text-mute mt-1">
          Update your admin sign-in email (username) or password anytime.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl bg-paper border border-line p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <ShieldCheck className="w-4 h-4 text-teak" />
          <span>Update Sign-In Credentials</span>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-mute mb-1">
            Current Password *
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-mute mb-1">
            Admin Email (Username)
          </label>
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="owner@nationalfurniture.in"
            className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">
              New Password (optional, min 8 chars)
            </label>
            <input
              type="password"
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat new password"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
        </div>

        {status.type === 'success' && (
          <p className="text-xs text-sage flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{status.message}</span>
          </p>
        )}
        {status.type === 'error' && (
          <p className="text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{status.message}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Save Credentials'}
        </button>
      </form>
    </div>
  );
}
