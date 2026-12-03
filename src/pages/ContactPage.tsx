import { FormEvent, useRef, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { OFFICES, SERVICES } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';

interface FormState {
  fullName: string;
  email: string;
  company: string;
  practice: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  company?: string;
  message?: string;
}

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    practice: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid corporate email address.';
    }
    if (form.company.trim().length < 2) {
      next.company = 'Please enter your organization name.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please share a brief summary of your objective (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      fullName: '',
      email: '',
      company: '',
      practice: SERVICES[0].title,
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div ref={pageRef}>
      <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-2xl">
          <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A]">
            Advisory Inquiries
          </p>
          <h1
            data-gsap="hero"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C1E21]"
          >
            Schedule an executive discovery conversation
          </h1>
          <p data-gsap="hero" className="mt-4 text-base leading-relaxed text-[#4A5E61]">
            Share your operational priorities below. A managing partner in your region
            will respond within one business day to arrange a confidential briefing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div
            data-gsap="reveal"
            className="rounded-2xl border border-[#CBD7D7] bg-white p-7 sm:p-9 lg:col-span-7"
          >
            {submitted ? (
              <div className="py-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8E5E5] text-[#1E8A8A]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21]">
                  Inquiry received
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4A5E61]">
                  Thank you, <span className="font-semibold text-[#0C1E21]">{form.fullName}</span>.
                  Your briefing request for <span className="font-semibold text-[#0C1E21]">{form.practice}</span> has
                  been routed to our partner desk, and a calendar invitation will be sent to{' '}
                  <span className="font-semibold text-[#0C1E21]">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-7 inline-flex min-h-[44px] items-center rounded-lg border border-[#0C1E21] px-5 py-2.5 text-sm font-medium text-[#0C1E21] transition-colors hover:bg-[#0C1E21] hover:text-white cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0C1E21]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Claire Beaumont"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD7D7] bg-[#F4F7F7] px-3.5 text-sm text-[#0C1E21] placeholder:text-[#4A5E61]/70 focus:border-[#1E8A8A] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0C1E21]"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="c.beaumont@enterprise.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD7D7] bg-[#F4F7F7] px-3.5 text-sm text-[#0C1E21] placeholder:text-[#4A5E61]/70 focus:border-[#1E8A8A] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#0C1E21]"
                    >
                      Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => {
                        setForm({ ...form, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: undefined });
                      }}
                      placeholder="Halcyon Logistics Ltd."
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD7D7] bg-[#F4F7F7] px-3.5 text-sm text-[#0C1E21] placeholder:text-[#4A5E61]/70 focus:border-[#1E8A8A] focus:bg-white focus:outline-none"
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-700">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-practice"
                      className="block text-xs font-semibold text-[#0C1E21]"
                    >
                      Primary Practice Area
                    </label>
                    <select
                      id="contact-practice"
                      value={form.practice}
                      onChange={(e) => setForm({ ...form, practice: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD7D7] bg-[#F4F7F7] px-3.5 text-sm text-[#0C1E21] focus:border-[#1E8A8A] focus:bg-white focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0C1E21]"
                  >
                    Engagement Scope &amp; Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Briefly describe your operational goals, target timeline, and key stakeholders..."
                    className="mt-1.5 w-full rounded-lg border border-[#CBD7D7] bg-[#F4F7F7] p-3.5 text-sm text-[#0C1E21] placeholder:text-[#4A5E61]/70 focus:border-[#1E8A8A] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E6EEEE] pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#4A5E61]">
                    All inquiries are covered by mutual NDA upon request.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1E8A8A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#166F6F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Discovery Call
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Offices Directory */}
          <div data-gsap="reveal" className="space-y-5 lg:col-span-5">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-[#CBD7D7] bg-white p-6"
              >
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21]">
                  {office.city} Office
                </h2>
                <div className="mt-4 space-y-2.5 text-sm text-[#4A5E61]">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8A8A]"
                      aria-hidden="true"
                    />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#1E8A8A]"
                      aria-hidden="true"
                    />
                    <span>{office.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#1E8A8A]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${office.email}`}
                      className="font-medium text-[#0C1E21] hover:text-[#1E8A8A]"
                    >
                      {office.email}
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
