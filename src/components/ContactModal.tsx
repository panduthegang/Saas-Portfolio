import { type FormEvent, useEffect, useState } from 'react';
import { CloseIcon } from './Icons';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-cobalt/25 p-4 backdrop-blur-[3px]"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[480px] rounded-[16px] border border-gridline bg-paper p-7 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-cobalt/70">
              CONTACT
            </p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-serif text-[34px] leading-none tracking-[-0.02em] text-cobalt"
            >
              Start a conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-cobalt transition-colors hover:bg-cobalt/10"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 space-y-6">
            <p className="font-mono text-[13px] leading-relaxed text-cobalt">
              Thank you, {name.trim()}. Your message has been prepared for{' '}
              <span className="underline">harshsrathod959@gmail.com</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-cobalt bg-cobalt px-6 py-2 font-mono text-[11.5px] font-medium tracking-[0.07em] text-white transition-colors hover:bg-cobalt-deep"
            >
              DONE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] tracking-[0.06em] text-cobalt/80"
              >
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full border-b border-cobalt/35 bg-transparent py-2 font-mono text-[13px] text-cobalt placeholder:text-cobalt/35 focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] tracking-[0.06em] text-cobalt/80"
              >
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full border-b border-cobalt/35 bg-transparent py-2 font-mono text-[13px] text-cobalt placeholder:text-cobalt/35 focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-[0.06em] text-cobalt/80"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project"
                className="mt-1.5 w-full resize-none border-b border-cobalt/35 bg-transparent py-2 font-mono text-[13px] text-cobalt placeholder:text-cobalt/35 focus:border-cobalt focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-mono text-[12px] text-signal">
                {error}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-cobalt px-7 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.07em] text-cobalt transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                SEND MESSAGE
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
