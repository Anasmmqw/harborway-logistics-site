import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {CheckCircle2, Clock, Mail, MapPin, MessageSquare, Send} from 'lucide-react';
import {formatWhatsAppUrl, type SiteContent} from '../lib/siteContent';

interface ContactSectionProps {
  contact: SiteContent['contact'];
  services: SiteContent['services'];
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function ContactSection({contact, services}: ContactSectionProps) {
  const serviceOptions = useMemo(() => {
    const titles = services.items.map((s) => s.title).filter(Boolean);
    if (contact.formLabels.extraServiceOption.trim()) {
      titles.push(contact.formLabels.extraServiceOption.trim());
    }
    return titles.length > 0 ? titles : ['Freight Forwarding'];
  }, [services.items, contact.formLabels.extraServiceOption]);

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: serviceOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedInfo, setSubmittedInfo] = useState<{
    refId: string;
    name: string;
    service: string;
  } | null>(null);

  useEffect(() => {
    if (!serviceOptions.includes(form.service)) {
      setForm((prev) => ({...prev, service: serviceOptions[0]}));
    }
  }, [serviceOptions, form.service]);

  const whatsappUrl = formatWhatsAppUrl(contact.phone);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.company.trim()) nextErrors.company = 'Company name is required.';

    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (!phoneDigits || phoneDigits.length < 8) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide brief cargo or inquiry details (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const refId = `HW-${now.getFullYear().toString().slice(-2)}${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${suffix}`;

    setSubmittedInfo({
      refId,
      name: form.name.trim(),
      service: form.service,
    });
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      service: serviceOptions[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Address, Working Hours, Email & WhatsApp Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[var(--hw-accent)] mb-2">{contact.eyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--hw-primary)] text-balance">
              {contact.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{contact.description}</p>

            <div className="mt-10 space-y-6 border-t border-[#E2E7EF] pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[var(--hw-accent)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--hw-primary)]">
                    {contact.officeCardTitle}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-[var(--hw-accent)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--hw-primary)]">
                    {contact.phoneCardTitle}
                  </h3>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-mono text-base font-medium text-[var(--hw-primary)] hover:text-[var(--hw-accent)] underline underline-offset-4 decoration-[#E2E7EF] hover:decoration-[var(--hw-accent)] transition-colors"
                  >
                    {contact.phone}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">{contact.phoneCardNote}</p>
                </div>
              </div>

              {contact.email.trim() && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[var(--hw-accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[var(--hw-primary)]">
                      {contact.emailCardTitle}
                    </h3>
                    <a
                      href={`mailto:${contact.email.trim()}`}
                      className="mt-1 inline-block text-sm font-medium text-[var(--hw-primary)] hover:text-[var(--hw-accent)] transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              {contact.workingHours.trim() && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[var(--hw-accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[var(--hw-primary)]">
                      {contact.hoursCardTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{contact.workingHours}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[var(--hw-primary)] bg-[#F4F6F9] hover:bg-[#E9EEF5] border border-[#E2E7EF] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hw-primary)]"
              >
                <MessageSquare className="w-4 h-4 text-[var(--hw-accent)]" />
                <span>
                  {contact.whatsappButtonPrefix} ({contact.phone})
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Business Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg p-7 sm:p-10">
            {submittedInfo ? (
              <div className="bg-white border border-[#E2E7EF] rounded-lg p-7 sm:p-8">
                <div className="flex items-center gap-3 text-[var(--hw-primary)]">
                  <CheckCircle2 className="w-6 h-6 text-[var(--hw-accent)] shrink-0" />
                  <h3 className="font-display text-xl font-semibold">
                    {contact.formLabels.successTitle}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {contact.formLabels.successMessage}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Reference:{' '}
                  <span className="font-mono font-medium text-[var(--hw-primary)]">
                    {submittedInfo.refId}
                  </span>{' '}
                  · {submittedInfo.name} · {submittedInfo.service}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{contact.formLabels.successWhatsappButton}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedInfo(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[var(--hw-primary)] bg-[#F4F6F9] hover:bg-[#E2E7EF] border border-[#E2E7EF] rounded-md transition-colors whitespace-nowrap"
                  >
                    {contact.formLabels.successResetButton}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                    >
                      {contact.formLabels.nameLabel}{' '}
                      <span className="text-[var(--hw-accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                      placeholder={contact.formLabels.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[var(--hw-accent)]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                    >
                      {contact.formLabels.companyLabel}{' '}
                      <span className="text-[var(--hw-accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((prev) => ({...prev, company: e.target.value}))}
                      placeholder={contact.formLabels.companyPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)]"
                    />
                    {errors.company && (
                      <p className="mt-1.5 text-xs text-[var(--hw-accent)]">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                    >
                      {contact.formLabels.emailLabel}{' '}
                      <span className="text-[var(--hw-accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                      placeholder={contact.formLabels.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[var(--hw-accent)]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                    >
                      {contact.formLabels.phoneLabel}{' '}
                      <span className="text-[var(--hw-accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({...prev, phone: e.target.value}))}
                      placeholder={contact.formLabels.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[var(--hw-accent)]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                  >
                    {contact.formLabels.serviceLabel}
                  </label>
                  <select
                    id="inquiry-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({...prev, service: e.target.value}))}
                    className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)]"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-[var(--hw-primary)] mb-1.5"
                  >
                    {contact.formLabels.messageLabel}{' '}
                    <span className="text-[var(--hw-accent)]">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                    placeholder={contact.formLabels.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[var(--hw-primary)] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[var(--hw-primary)] focus:ring-1 focus:ring-[var(--hw-primary)] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[var(--hw-accent)]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hw-primary)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>{contact.formLabels.submitButtonLabel}</span>
                  </button>
                  <span className="text-xs text-slate-500">{contact.formLabels.requiredHint}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
