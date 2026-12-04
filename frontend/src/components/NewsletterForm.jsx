import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setFeedback({ type: 'error', message: 'Please enter your email address.' });
      return;
    }
    if (!consent) {
      setFeedback({
        type: 'error',
        message: 'Please confirm your consent to join the Patron Circle.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: 'idle', message: '' });

    try {
      const res = await api.subscribeNewsletter({ email, consent, source: 'homepage' });
      setFeedback({
        type: 'success',
        message: res.message,
      });
      if (!res.data?.alreadySubscribed) {
        setEmail('');
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Unable to process subscription right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="patron-newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="patron-newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email for Patron Circle notes"
            className="flex-1 rounded-full bg-alabaster border border-hairline px-5 py-3.5 text-sm text-charcoal placeholder:text-muted focus:outline-none focus:border-teak"
            required
          />
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-ivory text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-teak-dark disabled:opacity-60 shadow-sm transition-all shrink-0"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Subscribing...</span>
              </>
            ) : (
              <>
                <span>Join Patron Circle</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <label className="flex items-start gap-2.5 text-xs text-stone cursor-pointer select-none">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-teak"
          />
          <span>
            I agree to receive collection previews and private studio invitations. Code{' '}
            <span className="font-semibold text-charcoal">NFI10</span> applies subject to studio
            validation. Unsubscribe anytime.
          </span>
        </label>
      </form>

      {feedback.type === 'success' && (
        <div
          role="status"
          className="p-3.5 rounded-xl border border-sage/40 bg-sage/10 text-charcoal text-xs flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
          <span>{feedback.message}</span>
        </div>
      )}

      {feedback.type === 'error' && (
        <div
          role="alert"
          className="p-3.5 rounded-xl border border-red-700/30 bg-red-50 text-red-900 text-xs flex items-center gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0" aria-hidden="true" />
          <span>{feedback.message}</span>
        </div>
      )}
    </div>
  );
}
