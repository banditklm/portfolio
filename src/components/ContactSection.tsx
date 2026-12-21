'use client';

import { useState, type FormEvent } from 'react';
import { Github, Send } from 'lucide-react';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export default function ContactSection({ onShowToast }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const emailParams = new URLSearchParams({
      subject: `Portfolio contact from ${trimmedName}`,
      body: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    });

    setStatus('Your email app should open with a draft. Press Send to deliver your message.');
    onShowToast('Opening a prefilled email draft.');
    window.location.href = `mailto:kaltoum.elmounjid123@gmail.com?${emailParams.toString()}`;
  }

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t theme-border"
    >
      <div className="rounded-3xl border theme-border theme-card p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start shadow-sm">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest accent-text">
            Let&apos;s Connect
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Build something thoughtful together
          </h2>
          <p className="text-sm theme-muted leading-relaxed">
            Interested in full-stack engineering roles, agentic AI workflow prototyping, or
            freelance web products. Send a note below to open a prefilled email draft.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href="https://github.com/banditklm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border theme-border theme-surface text-xs font-mono hover:opacity-90 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="senderName"
                className="block text-xs font-medium mb-1.5 theme-muted"
              >
                Name
              </label>
              <input
                id="senderName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl border theme-border theme-surface text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="senderEmail"
                className="block text-xs font-medium mb-1.5 theme-muted"
              >
                Email
              </label>
              <input
                id="senderEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border theme-border theme-surface text-sm"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="senderMessage"
              className="block text-xs font-medium mb-1.5 theme-muted"
            >
              Message
            </label>
            <textarea
              id="senderMessage"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project or role..."
              className="w-full px-3.5 py-2.5 rounded-xl border theme-border theme-surface text-sm resize-none"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Open Email Draft</span>
            </button>
            {status && <span className="text-xs theme-muted">{status}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
