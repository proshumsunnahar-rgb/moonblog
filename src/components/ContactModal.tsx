import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, X } from 'lucide-react';
import type { ProfileContent } from '../hooks/useSiteContent';

interface ContactModalProps {
  isOpen: boolean;
  profile: ProfileContent;
  initialSubject?: string;
  onSaveMessage: (msg: { name: string; email: string; message: string }) => void;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  profile,
  initialSubject = '',
  onSaveMessage,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubmitted(false);
      if (initialSubject) {
        setMessage(`Hi, I would love to discuss ${initialSubject}.`);
      }
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and a short message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onSaveMessage({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-in relative w-full max-w-[480px] rounded-[24px] bg-white p-7 shadow-2xl sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F2F2F2] text-[#525252] transition-colors hover:bg-[#E5E5E5] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          <X className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {submitted ? (
          <div className="flex flex-col items-start gap-5 py-3">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={`${profile.name}, ${profile.role}`}
                className="h-24 w-20 rounded-2xl object-cover object-top"
                referrerPolicy="no-referrer"
              />
            ) : null}
            <div className="space-y-2">
              <h2
                id="contact-modal-title"
                className="font-display text-3xl font-bold tracking-tight text-[#0A0A0A]"
              >
                Thanks for saying hey!
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#454545]">
                Your note from <span className="font-medium text-[#0A0A0A]">{name.trim()}</span> has
                been saved to the Admin Panel inbox. You can also reach{' '}
                <span className="font-medium text-[#0A0A0A]">{profile.name}</span> directly at{' '}
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline decoration-[#D4D4D4] underline-offset-4 hover:text-[#0A0A0A]"
                  >
                    {profile.email}
                  </a>
                ) : null}
                {profile.email && profile.phone ? ' or ' : ''}
                {profile.phone ? (
                  <a
                    href={`tel:${profile.phone}`}
                    className="tabular-nums underline decoration-[#D4D4D4] underline-offset-4 hover:text-[#0A0A0A]"
                  >
                    {profile.phone}
                  </a>
                ) : null}
                .
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#111111] bg-[#111111] px-8 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#2A2A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              Back to portfolio
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3.5 pr-10">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={`${profile.name}, ${profile.role}`}
                  className="h-14 w-12 shrink-0 rounded-xl object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              ) : null}
              <div className="min-w-0">
                <h2
                  id="contact-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]"
                >
                  Say hey!
                </h2>
                <p className="truncate text-[13.5px] text-[#6B6B6B]">
                  {profile.name} · {profile.role}
                </p>
              </div>
            </div>

            {profile.email || profile.phone ? (
              <div className="mt-5 space-y-2 border-y border-[#EFEFEF] py-4 text-[14px]">
                {profile.email ? (
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex min-w-0 items-center gap-2 text-[#1A1A1A] transition-colors hover:text-[#0A0A0A]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#737373]" strokeWidth={1.7} />
                      <span className="truncate">{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(profile.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium text-[#6B6B6B] transition-colors hover:bg-[#F5F5F5] hover:text-[#0A0A0A]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : null}

                {profile.phone ? (
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`tel:${profile.phone}`}
                      className="inline-flex tabular-nums items-center gap-2 text-[#1A1A1A] transition-colors hover:text-[#0A0A0A]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#737373]" strokeWidth={1.7} />
                      <span>{profile.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(profile.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium text-[#6B6B6B] transition-colors hover:bg-[#F5F5F5] hover:text-[#0A0A0A]"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#262626]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[13px] font-medium text-[#262626]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13px] font-medium text-[#262626]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about your brand or campaign goal..."
                  className="w-full resize-none rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              {error ? (
                <p role="alert" className="text-[13.5px] font-medium text-[#B91C1C]">
                  {error}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-5 py-2.5 text-[14.5px] font-medium text-[#525252] transition-colors hover:bg-[#F5F5F5] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#111111] bg-[#111111] px-8 py-2.5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#2A2A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  Send note
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
