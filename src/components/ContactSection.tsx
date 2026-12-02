import {useState, type FormEvent} from 'react';
import {CheckCircle2, MapPin, MessageSquare, Send} from 'lucide-react';
import {
  COMPANY_FULL_ADDRESS,
  COMPANY_LEGAL_NAME,
  COMPANY_PHONE_DISPLAY,
  SERVICE_OPTIONS,
  WHATSAPP_URL,
} from '../lib/constants';
import {saveInquiry, type InquiryRecord} from '../lib/analyticsStorage';

interface ContactSectionProps {
  onInquirySaved: (record: InquiryRecord) => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  message: '',
};

export function ContactSection({onInquirySaved}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);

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

    const saved = saveInquiry(form);
    onInquirySaved(saved);
    setSubmittedRecord(saved);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Address & WhatsApp Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#9B1B30] mb-2">Contact Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] text-balance">
              Request a Commercial Quote or Operational Consultation
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Share your shipment specifications with {COMPANY_LEGAL_NAME}. Our team in Nasr City
              responds to commercial inquiries and quotation requests promptly.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#E2E7EF] pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#9B1B30]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                    Cairo Head Office
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {COMPANY_FULL_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#9B1B30]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                    Phone &amp; Direct WhatsApp
                  </h3>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-mono text-base font-medium text-[#0B1F3A] hover:text-[#9B1B30] underline underline-offset-4 decoration-[#E2E7EF] hover:decoration-[#9B1B30] transition-colors"
                  >
                    {COMPANY_PHONE_DISPLAY}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Opens a direct WhatsApp conversation with our desk.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[#0B1F3A] bg-[#F4F6F9] hover:bg-[#E9EEF5] border border-[#E2E7EF] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
              >
                <MessageSquare className="w-4 h-4 text-[#9B1B30]" />
                <span>Message on WhatsApp ({COMPANY_PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Business Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg p-7 sm:p-10">
            {submittedRecord ? (
              <div className="bg-white border border-[#E2E7EF] rounded-lg p-7 sm:p-8">
                <div className="flex items-center gap-3 text-[#0B1F3A]">
                  <CheckCircle2 className="w-6 h-6 text-[#9B1B30] shrink-0" />
                  <h3 className="font-display text-xl font-semibold">
                    Business Inquiry Recorded
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-medium text-[#0B1F3A]">{submittedRecord.name}</span>.
                  Your inquiry for{' '}
                  <span className="font-medium text-[#0B1F3A]">{submittedRecord.service}</span> has
                  been saved under reference{' '}
                  <span className="font-mono text-xs font-medium text-[#0B1F3A]">
                    {submittedRecord.id}
                  </span>
                  . For immediate assistance, you may also reach our Cairo desk directly on WhatsApp.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#0B1F3A] bg-[#F4F6F9] hover:bg-[#E2E7EF] border border-[#E2E7EF] rounded-md transition-colors whitespace-nowrap"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Full Name <span className="text-[#9B1B30]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                      placeholder="Karim Mansour"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#9B1B30]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Company <span className="text-[#9B1B30]">*</span>
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((prev) => ({...prev, company: e.target.value}))}
                      placeholder="Company Name"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A]"
                    />
                    {errors.company && (
                      <p className="mt-1.5 text-xs text-[#9B1B30]">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Business Email <span className="text-[#9B1B30]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9B1B30]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Phone / WhatsApp <span className="text-[#9B1B30]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({...prev, phone: e.target.value}))}
                      placeholder="+20 100 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9B1B30]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Required Service
                  </label>
                  <select
                    id="inquiry-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({...prev, service: e.target.value}))}
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A]"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Shipment or Inquiry Details <span className="text-[#9B1B30]">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                    placeholder="Specify origin port/city, destination, commodity type, and estimated volume or container size..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#9B1B30]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Business Inquiry</span>
                  </button>
                  <span className="text-xs text-slate-500">
                    All fields marked with * are required.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
