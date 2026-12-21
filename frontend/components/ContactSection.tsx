import { useState, FormEvent } from 'react';
import { Copy, Check, Mail, Phone, Github, Linkedin, Send, ArrowUpRight, Share2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactInquiry } from '../api/portfolioClient';
import { Reveal } from './Reveal';

const MESSAGE_TEMPLATES = [
  {
    label: 'Full-Stack Role',
    text: 'Hi Keerthi, we reviewed your Bitezy and Spring Boot/React projects and would love to discuss a Full-Stack Developer opportunity with our team.',
  },
  {
    label: 'Java Backend Role',
    text: 'Hi Keerthi, your experience with Java, Spring Boot, JPA, and REST APIs stood out to us. Are you available for an introductory chat this week?',
  },
  {
    label: 'Collaboration',
    text: 'Hi Keerthi, I came across your portfolio and would like to connect about collaborating on a software project.',
  },
];

export function ContactSection() {
  const { data } = usePortfolio();
  const PROFILE = data.profile;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'name' | 'email' | 'message', string>>
  >({});
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyPortfolioUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setSubmittedRef(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      if (!response.ok) {
        setError(response.error);
        if (response.fields) {
          setFieldErrors(response.fields);
        }
        return;
      }

      setSubmittedRef(response.referenceId);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError(`Could not reach the server. You can email ${PROFILE.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column: Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#F94D1E] mb-2">
                  06. Get in Touch
                </p>
                <h2
                  className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                  style={{ textWrap: 'balance' }}
                >
                  Open to Full Stack & Software Engineering roles.
                </h2>
                <p className="text-sm md:text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400 mt-3">
                  Whether you are hiring for full-stack Java/React roles, looking to collaborate on a
                  project, or want to discuss backend engineering, feel free to reach out directly.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-[#F94D1E] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-900 rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F94D1E]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-between gap-3 p-4 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 p-3.5 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-[#F94D1E] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 p-3.5 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-[#F94D1E] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                  </a>
                </div>

                {/* Share Portfolio Link Button */}
                <button
                  type="button"
                  onClick={handleCopyPortfolioUrl}
                  className="w-full flex items-center justify-between gap-3 p-3.5 bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-[#F94D1E] hover:text-[#F94D1E] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    {copiedUrl ? (
                      <Check className="w-3.5 h-3.5 text-[#F94D1E]" aria-hidden="true" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedUrl ? 'Portfolio link copied to clipboard' : 'Share Portfolio Link'}</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {copiedUrl ? 'Done' : 'Copy URL'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Message Composer with Quick Templates */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-5"
              >
                {/* Quick Inquiry Starter Buttons */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Quick starters
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {MESSAGE_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.label}
                        type="button"
                        onClick={() => setMessage(tpl.text)}
                        className="px-3 py-1.5 text-xs font-medium bg-zinc-100 dark:bg-zinc-900 hover:bg-[#F94D1E] hover:text-white text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#F94D1E] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#F94D1E] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project you have in mind..."
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#F94D1E] transition-colors resize-y"
                  />
                </div>

                {fieldErrors.name && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.name}
                  </p>
                )}
                {fieldErrors.email && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
                {fieldErrors.message && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.message}
                  </p>
                )}

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                {submittedRef && (
                  <p role="status" className="text-xs font-medium text-[#F94D1E]">
                    Message received by the server (Ref: <span className="font-mono">{submittedRef}</span>). Thanks for reaching out!
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Direct inquiry to {PROFILE.name}
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F94D1E] hover:bg-[#e03e12] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F94D1E]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
