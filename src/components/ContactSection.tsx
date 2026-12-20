import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { INQUIRY_TOPICS, PROFILE } from '../data/portfolioData';
import { LaptopShowcase } from './ProjectMockups';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`${label} copied to clipboard`);
    } catch {
      onNotify(`Could not copy ${label.toLowerCase()}. Please select it manually.`);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
    onNotify('Inquiry ready — thank you for reaching out!');
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${topic} — Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Daniel,\n\n${message}\n\nBest regards,\n${name}${email ? `\n${email}` : ''}`
  )}`;

  const contactItems = [
    {
      label: 'Email',
      value: PROFILE.email,
      icon: Mail,
      copyValue: PROFILE.email,
      href: PROFILE.emailHref,
      external: false,
    },
    {
      label: 'Phone',
      value: PROFILE.phoneDisplay,
      icon: Phone,
      copyValue: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
      external: false,
    },
    {
      label: 'Instagram',
      value: PROFILE.instagramHandle,
      icon: Instagram,
      copyValue: PROFILE.instagramHandle,
      href: PROFILE.instagramUrl,
      external: true,
    },
    {
      label: 'Location',
      value: PROFILE.locationFull,
      icon: MapPin,
      copyValue: PROFILE.locationFull,
      href: null,
      external: false,
    },
  ];

  return (
    <footer id="contact" className="overflow-hidden bg-[#090909]">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        {/* Top Row: Heading + Direct Contact Channels + Laptop Showcase */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Heading */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl leading-[0.94] font-bold tracking-[0.02em] text-white uppercase sm:text-5xl">
              Let&apos;s Work
              <br />
              Together{' '}
              <Sparkles
                className="mb-2 inline-block h-5 w-5 text-[#EF4444]"
                aria-hidden="true"
              />
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Open for website and app projects, graphic design, and digital collaborations
              including agri-tech initiatives.
            </p>

            <a
              href="#inquiry-form"
              className="group mt-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.1em] text-[#EF4444] uppercase transition-colors hover:text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DC2626]/60 transition-colors group-hover:bg-[#DC2626] group-hover:text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Send a Message</span>
            </a>
          </div>

          {/* Center: Contact list matching reference layout */}
          <div className="lg:col-span-4">
            <ul className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 border-b border-zinc-800/80 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DC2626]/45 bg-[#121212]">
                        <Icon className="h-4 w-4 text-zinc-200" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-[0.08em] text-zinc-500 uppercase">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="block truncate text-sm font-medium text-zinc-200 transition-colors hover:text-[#EF4444]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-medium text-zinc-200">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.copyValue, item.label)}
                      aria-label={`Copy ${item.label}`}
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Sleek Dark Laptop Showcase */}
          <div className="overflow-hidden px-3 py-2 lg:col-span-4">
            <LaptopShowcase />
          </div>
        </div>

        {/* Bottom Row: Working Validated Inquiry Form */}
        <div
          id="inquiry-form"
          className="mt-16 border-t border-zinc-800/90 pt-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl font-bold tracking-[0.04em] text-white uppercase">
                Start an Inquiry
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
                Share your project idea or collaboration details and Daniel will follow up
                via email or WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-8">
              {submitted ? (
                <div className="border border-zinc-800 bg-[#111111] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#EF4444]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-2xl font-bold tracking-[0.03em] text-white uppercase">
                        Message Prepared
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        Thank you, <span className="font-semibold text-white">{name}</span>.
                        Your inquiry about <span className="text-zinc-100">{topic}</span> is
                        ready. Open your email client below to send it straight to{' '}
                        <span className="text-zinc-100">{PROFILE.email}</span>.
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoLink}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#DC2626] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex min-h-[42px] cursor-pointer items-center rounded-sm border border-zinc-700 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-zinc-200 uppercase transition-colors hover:border-zinc-400 hover:text-white"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-[0.08em] text-zinc-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Budi Santoso"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full rounded-sm border bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                        errors.name ? 'border-[#EF4444]' : 'border-zinc-800'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-[0.08em] text-zinc-300 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full rounded-sm border bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                        errors.email ? 'border-[#EF4444]' : 'border-zinc-800'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold tracking-[0.08em] text-zinc-300 uppercase">
                      Project Type
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          aria-pressed={topic === item}
                          className={`cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                            topic === item
                              ? 'border-[#DC2626] bg-[#DC2626] text-white'
                              : 'border-zinc-800 bg-[#111111] text-zinc-300 hover:border-zinc-600 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.08em] text-zinc-300 uppercase"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Tell me about your website, app, design need, or collaboration idea..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-2 w-full rounded-sm border bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#DC2626] focus:outline-none ${
                        errors.message ? 'border-[#EF4444]' : 'border-zinc-800'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                    <p className="text-xs text-zinc-500">
                      Response usually within 1–2 days via email or WhatsApp.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm bg-[#DC2626] px-6 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-zinc-900 bg-[#060606]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-zinc-500 sm:flex-row sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <p>Jember, East Java · Universitas Jember</p>
        </div>
      </div>
    </footer>
  );
}
