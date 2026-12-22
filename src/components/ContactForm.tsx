import { memo, useRef, useState } from 'react';

export const ContactForm = memo(function ContactForm() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botcheck: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: 'idle' | 'error' | 'success';
    text: string;
  }>({ type: 'idle', text: '' });
  const isSubmittingRef = useRef(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;

    // Honeypot check: ignore automated spam without displaying fake success
    if (formState.botcheck) {
      return;
    }

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setFormFeedback({
        type: 'error',
        text: 'Please fill in your name, email, and message before submitting.',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();
    if (!accessKey) {
      console.error('Web3Forms configuration error: VITE_WEB3FORMS_ACCESS_KEY is missing.');
      setFormFeedback({
        type: 'error',
        text: 'Something went wrong. Please try again.',
      });
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFormFeedback({ type: 'idle', text: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New message from your portfolio',
          from_name: name,
          name,
          email,
          replyto: email,
          message,
        }),
      });

      let result: { success?: boolean; message?: string } | null = null;
      try {
        result = (await response.json()) as { success?: boolean; message?: string };
      } catch {
        result = null;
      }

      if (response.ok && result?.success) {
        setFormFeedback({
          type: 'success',
          text: "Thanks for reaching out! I'll get back to you soon.",
        });
        setFormState({ name: '', email: '', message: '', botcheck: false });
      } else {
        console.error('Web3Forms submission failed:', {
          status: response.status,
          message: result?.message ?? 'Unexpected API response',
        });
        setFormFeedback({
          type: 'error',
          text: 'Something went wrong. Please try again.',
        });
      }
    } catch (error) {
      console.error('Web3Forms network error:', error);
      setFormFeedback({
        type: 'error',
        text: 'Something went wrong. Please try again.',
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleFormSubmit}
      aria-busy={isSubmitting}
      noValidate
    >
      <input
        type="checkbox"
        name="botcheck"
        className="contact-honeypot"
        checked={formState.botcheck}
        onChange={(e) => setFormState((s) => ({ ...s, botcheck: e.target.checked }))}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="contact-field">
        <span>Name</span>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={formState.name}
          onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
          autoComplete="name"
          required
        />
      </label>

      <label className="contact-field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={formState.email}
          onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
          autoComplete="email"
          required
        />
      </label>

      <label className="contact-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell me what's on your mind..."
          value={formState.message}
          onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
          required
        />
      </label>

      <button type="submit" className="contact-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>

      {formFeedback.type !== 'idle' && (
        <p
          className={`contact-feedback contact-feedback--${formFeedback.type}`}
          role="status"
        >
          {formFeedback.text}
        </p>
      )}
    </form>
  );
});
