import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import {
  INQUIRY_TOPICS,
  PROFILE,
  type InquiryTopic,
  type ProjectItem,
} from '../data/portfolioData';

interface ContactSectionProps {
  referencedProject: ProjectItem | null;
  onClearReferencedProject: () => void;
  onNotify: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Slide 6: Direct Contact Channels + Honest Editable Email Draft + Closing Footer Bar
 */
export function ContactSection({
  referencedProject,
  onClearReferencedProject,
  onNotify,
}: ContactSectionProps) {
  const [budget, setBudget] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftReady, setDraftReady] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (referencedProject) {
      setTopic(referencedProject.inquiryTopic);
      setDraftReady(false);
    }
  }, [referencedProject]);

  const handleCopy = async (value: string, label: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`${label} copied`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      onNotify(`Could not copy ${label.toLowerCase()}. Select and copy it manually.`);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Add at least 10 characters about your project or question.';
    }
    return nextErrors;
  };

  const handlePrepareDraft = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setDraftReady(true);
    onNotify('Email draft prepared below. Open your mail app or copy it to send.');
  };

  const handleClear = () => {
    setBudget('');
    setName('');
    setEmail('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setErrors({});
    setDraftReady(false);
    onClearReferencedProject();
  };

  const subjectLine = referencedProject
    ? `${topic} (Reference: ${referencedProject.title}) — from ${name.trim() || 'Portfolio Visitor'}`
    : `${topic} — from ${name.trim() || 'Portfolio Visitor'}`;

  const draftBody = [
    'Hi Daniel,',
    '',
    referencedProject
      ? `Referenced project: ${referencedProject.title} (${referencedProject.domain})`
      : null,
    `Project type: ${topic}`,
    budget ? `Budget: ${budget}` : null,
    '',
    message.trim(),
    '',
    `From: ${name.trim()}`,
    `Reply email: ${email.trim()}`,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const fullCopyText = `To: ${PROFILE.email}\nSubject: ${subjectLine}\n\n${draftBody}`;

  const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(draftBody)}`;

  const greeting = referencedProject
    ? 'Halo Daniel, saya tertarik dengan proyek ' + referencedProject.title + ' dan ingin mendiskusikan proyek serupa.'
    : 'Halo Daniel, saya ingin berdiskusi tentang proyek baru.';
  const chatUrl = PROFILE.whatsappHref + '?text=' + encodeURIComponent(greeting);

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.email,
      href: PROFILE.emailHref,
      external: false,
    },
    {
      key: 'phone',
      label: 'Phone / WhatsApp',
      value: PROFILE.phoneDisplay,
      href: chatUrl,
      external: true,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      value: PROFILE.instagramHandle,
      href: PROFILE.instagramUrl,
      external: true,
    },
    {
      key: 'location',
      label: 'Location',
      value: PROFILE.locationFull,
      href: null,
      external: false,
    },
  ];

  return (
    <footer
      id="contact"
      className="fullpage-section flex min-h-svh flex-col justify-between overflow-hidden bg-[#090909] pt-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-12 sm:px-8 lg:px-14 lg:py-6 xl:px-16">
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Direct channels */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
              Contact
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
              {PROFILE.availability}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a id="project-chat" className="inline-flex min-h-11 items-center rounded-sm bg-red-600 px-5 font-semibold text-white hover:bg-red-700" href={chatUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a>
              <a className="py-3 underline underline-offset-4" href="https://github.com/danakm564-collab" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="py-3 underline underline-offset-4" href="?cv" target="_blank" rel="noopener noreferrer">View CV ↗</a>
            </div>
            {referencedProject && <p className="mt-2 text-xs text-zinc-400">Your WhatsApp message will mention {referencedProject.title}.</p>}

            <ul className="mt-6 divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
              {contactItems.map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <li key={item.key} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-400">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="mt-0.5 block truncate text-sm font-medium text-zinc-100 transition-colors hover:text-[#EF4444] sm:text-base"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-medium text-zinc-100 sm:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.value, item.label, item.key)}
                      aria-label={`Copy ${item.label}`}
                      className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Honest editable email draft builder */}
          <div id="inquiry-form" className="lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-white">Prepare an email draft</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 [overflow-wrap:anywhere] sm:text-sm">
              Fill in your details to prepare a message draft for{' '}
              <span className="text-zinc-200">{PROFILE.email}</span>. You review and send it from
              your own email app or copy the text.
            </p>

            {referencedProject && (
              <div className="mt-3 flex items-center justify-between gap-3 border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm">
                <p className="text-zinc-200">
                  Referenced work:{' '}
                  <span className="font-semibold text-white">{referencedProject.title}</span>{' '}
                  <span className="text-zinc-400">({referencedProject.domain})</span>
                </p>
                <button
                  type="button"
                  onClick={onClearReferencedProject}
                  aria-label="Remove referenced project"
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {draftReady ? (
              <div className="mt-4 border border-zinc-800 bg-[#111113] p-5">
                <p className="text-sm font-semibold text-white">Draft ready to send</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Nothing has been sent yet. Open your email app to confirm and send, or copy the
                  draft below.
                </p>

                <pre className="mt-3 max-h-44 overflow-y-auto border border-zinc-800 bg-[#090909] p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-200 sm:text-sm">
                  {fullCopyText}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoLink}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#DC2626] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B91C1C] sm:text-sm"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open email app</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(fullCopyText, 'Draft text', 'draft')}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:text-white sm:text-sm"
                  >
                    {copiedKey === 'draft' ? (
                      <>
                        <Check className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                        <span>Copied draft</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy draft text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDraftReady(false)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center px-2 py-1.5 text-xs font-medium text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white sm:text-sm"
                  >
                    Edit draft
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex min-h-[40px] cursor-pointer items-center px-2 py-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-200 sm:text-sm"
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handlePrepareDraft}
                noValidate
                className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-200">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Budi Santoso"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-sm border bg-[#111113] px-3 py-2 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                      errors.name ? 'border-[#EF4444]' : 'border-zinc-800'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-200"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-sm border bg-[#111113] px-3 py-2 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                      errors.email ? 'border-[#EF4444]' : 'border-zinc-800'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium text-zinc-200">Project type</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {INQUIRY_TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={topic === item}
                        className={`min-h-[34px] cursor-pointer rounded-sm border px-3 py-1 text-left text-xs font-medium transition-colors ${
                          topic === item
                            ? 'border-[#DC2626] bg-[#DC2626] text-white'
                            : 'border-zinc-800 bg-[#111113] text-zinc-300 hover:border-zinc-600 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-4 block text-xs font-medium text-zinc-200">
                    Estimated budget (optional)
                    <select className="mt-1.5 block min-h-11 w-full rounded-sm border border-zinc-800 bg-[#111113] px-3 text-sm" value={budget} onChange={event => setBudget(event.target.value)}>
                      <option value="">Open to discussion</option>
                      {['Under Rp1 million', 'Rp1–5 million', 'Rp5–10 million', 'Over Rp10 million'].map(range => <option key={range}>{range}</option>)}
                    </select>
                  </label>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-200"
                  >
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Describe the website, app, design work, or collaboration you have in mind..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 min-h-[82px] w-full rounded-sm border bg-[#111113] px-3 py-2 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                      errors.message ? 'border-[#EF4444]' : 'border-zinc-800'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center">
                  <p className="max-w-sm text-xs leading-relaxed text-zinc-400">
                    Generates a draft for your email app or clipboard. No message is sent until you
                    confirm it yourself.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-sm bg-[#DC2626] px-5 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
                  >
                    Prepare email draft
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Contact footer */}
      <div className="border-t border-zinc-900 bg-[#060606]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-5 py-3.5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8 lg:px-14 xl:px-16">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
          <p>
            {PROFILE.locationShort} · {PROFILE.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
