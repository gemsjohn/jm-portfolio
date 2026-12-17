import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { ENGINEER_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Hardware Consulting');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'submitted'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus('error');
      setErrorText('Please complete your name, email address, and project message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormStatus('error');
      setErrorText('Please enter a valid email address.');
      return;
    }

    setFormStatus('submitted');
    setErrorText('');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 border-t border-zinc-200 no-print"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left column: Direct contact & profiles */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
              Get in Touch
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Open to embedded hardware roles and custom PCB design engagements. Reach out directly via Email.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl divide-y divide-zinc-200">
            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs text-slate-500 mb-0.5">Direct Email</div>
                <div className="text-sm font-medium text-slate-900 font-mono truncate">
                  {ENGINEER_PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={ENGINEER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 flex items-center justify-between gap-4 hover:bg-zinc-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-slate-700" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">GitHub</div>
                  <div className="text-xs text-slate-500">
                    KiCad schematics, Gerbers &amp; STM32 firmware
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={ENGINEER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 flex items-center justify-between gap-4 hover:bg-zinc-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-slate-700" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">LinkedIn</div>
                  <div className="text-xs text-slate-500">
                    Professional background &amp; engineering network
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column: Clean frontend contact form */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-6">
              <Mail className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span>Send a Message</span>
            </div>

            {formStatus === 'submitted' ? (
              <div
                role="status"
                className="p-6 rounded-lg bg-blue-50 border border-blue-200 text-slate-900 space-y-3"
              >
                <div className="flex items-center gap-2 font-semibold text-blue-800">
                  <Check className="w-5 h-5 text-blue-600" aria-hidden="true" />
                  <span>Message Prepared</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Thank you for reaching out. Since this portfolio runs purely on the frontend, no
                  message was transmitted to a server—you can email{' '}
                  <span className="font-mono text-slate-900">{ENGINEER_PROFILE.email}</span>{' '}
                  directly for immediate replies.
                </p>
                <button
                  type="button"
                  onClick={() => setFormStatus('idle')}
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-blue-700 bg-white border border-blue-200 rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formStatus === 'error' && errorText && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    {errorText}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-zinc-50 border border-zinc-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="johndoe@company.com"
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-zinc-50 border border-zinc-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-zinc-50 border border-zinc-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  >
                    <option value="Hardware Consulting">Custom PCB / Hardware Consulting</option>
                    <option value="Full-Time Role">Full-Time Hardware Engineering Role</option>
                    <option value="Flight Controller / ESC">Flight Controller or ESC Collaboration</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your hardware project, role, or timeline..."
                    required
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-zinc-50 border border-zinc-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors resize-y"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-slate-500">
                    All fields validated locally in browser.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
