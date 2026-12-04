import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function Privacy() {
  const [unsubEmail, setUnsubEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleUnsubscribe = async (e) => {
    e.preventDefault();
    if (!unsubEmail.trim()) return;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const res = await api.unsubscribeNewsletter({ email: unsubEmail });
      setStatus({ type: 'success', message: res.message });
      setUnsubEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <header className="space-y-3 pb-6 border-b border-hairline">
          <p className="eyebrow text-teak">DPDP Compliance &amp; Consent Governance</p>
          <h1 className="font-editorial heading-section font-normal text-charcoal">
            Privacy, Consent &amp; Data Stewardship
          </h1>
          <p className="text-sm text-stone">
            Notice on how consultation enquiries and Patron Circle email preferences are handled.
          </p>
        </header>

        <section className="space-y-4 text-sm text-stone leading-relaxed">
          <h2 className="font-editorial text-2xl text-charcoal">1. Data Minimization &amp; Purpose</h2>
          <p>
            When you submit a design consultation enquiry, we collect only the contact details and
            project parameters (name, phone number, optional email, room interest, indicative budget,
            and timeline) needed for our design team to prepare for and respond to your request.
          </p>

          <h2 className="font-editorial text-2xl text-charcoal pt-2">2. Explicit Consent</h2>
          <p>
            Neither the consultation form nor the Patron Circle newsletter collects consent
            silently. You must actively confirm communication consent before your submission is
            recorded.
          </p>

          <h2 className="font-editorial text-2xl text-charcoal pt-2">3. Right to Withdraw &amp; Unsubscribe</h2>
          <p>
            You may withdraw from Patron Circle newsletters at any time using the instant
            opt-out form below. Once unsubscribed, your record is immediately marked inactive and
            honored across studio communications.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] space-y-4">
          <h2 className="font-editorial text-2xl text-charcoal">Unsubscribe from Patron Circle</h2>
          <p className="text-xs text-stone">
            Enter your subscribed email address to immediately mark your newsletter preference as
            unsubscribed.
          </p>

          <form onSubmit={handleUnsubscribe} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="unsubscribe-email" className="sr-only">
              Email address to unsubscribe
            </label>
            <input
              id="unsubscribe-email"
              type="email"
              required
              value={unsubEmail}
              onChange={(e) => setUnsubEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 rounded-full bg-ivory border border-hairline px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-teak"
            />
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark disabled:opacity-60"
            >
              {submitting ? 'Updating...' : 'Unsubscribe'}
            </button>
          </form>

          {status.type === 'success' && (
            <p className="text-xs text-sage flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{status.message}</span>
            </p>
          )}
          {status.type === 'error' && (
            <p className="text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{status.message}</span>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
