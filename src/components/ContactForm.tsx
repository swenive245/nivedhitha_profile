import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { brandConfig, isFormProviderReady } from '../config/brand';
import { coreServices, specializedAddOnServices } from '../data/services';

interface ContactFormProps {
  initialService?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  website: string;
  budget: string;
  details: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

const serviceOptions = [
  ...coreServices.map((s) => s.title),
  ...specializedAddOnServices.map((s) => s.title),
  'One-Time Project',
  'Monthly Retainer',
  'General Consultation',
];

const budgetOptions = [
  'Prefer to discuss after scope review',
  'Small starter / audit project',
  'Website / E-Commerce build',
  'Monthly marketing retainer',
];

export function ContactForm({ initialService = '' }: ContactFormProps) {
  const providerReady = isFormProviderReady();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service: initialService || serviceOptions[0],
    website: '',
    budget: '',
    details: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim() || values.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a phone or WhatsApp number so I can reach you.';
    }
    if (!values.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (values.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(values.website.trim())) {
      nextErrors.website = 'Please enter a valid website URL (e.g. https://example.com).';
    }
    if (!values.details.trim() || values.details.trim().length < 15) {
      nextErrors.details = 'Please share at least a brief summary of your project (15+ characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    if (!providerReady) {
      setSubmitState({
        status: 'error',
        message:
          'Online form delivery is not configured yet. Please configure Formspree or EmailJS in src/config/brand.ts (or .env) before submitting.',
      });
      return;
    }

    const { provider, formspreeEndpoint, emailjsServiceId, emailjsTemplateId, emailjsPublicKey } =
      brandConfig.form;

    if (provider === 'mailto') {
      const subject = encodeURIComponent(
        `Project Enquiry (${values.service}) — ${values.name.trim()}`
      );
      const body = encodeURIComponent(
        [
          `Name: ${values.name.trim()}`,
          `Email: ${values.email.trim()}`,
          `Phone / WhatsApp: ${values.phone.trim()}`,
          `Service: ${values.service}`,
          values.website ? `Website: ${values.website.trim()}` : '',
          values.budget ? `Budget Note: ${values.budget}` : '',
          '',
          'Project Details:',
          values.details.trim(),
        ]
          .filter(Boolean)
          .join('\n')
      );
      window.location.href = `mailto:${brandConfig.contact.email}?subject=${subject}&body=${body}`;
      setSubmitState({
        status: 'success',
        message:
          'Your email app has been opened with a pre-filled enquiry draft. Please click Send in your email client to complete delivery.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      if (provider === 'formspree') {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            service: values.service,
            website: values.website.trim() || 'Not provided',
            budget: values.budget || 'Not specified',
            message: values.details.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }

        setSubmitState({
          status: 'success',
          message: 'Thank you. Your project enquiry has been received by the configured form service.',
        });
        setValues({
          name: '',
          email: '',
          phone: '',
          service: serviceOptions[0],
          website: '',
          budget: '',
          details: '',
        });
        return;
      }

      if (provider === 'emailjs') {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsTemplateId,
            user_id: emailjsPublicKey,
            template_params: {
              from_name: values.name.trim(),
              reply_to: values.email.trim(),
              phone: values.phone.trim(),
              service: values.service,
              website: values.website.trim() || 'Not provided',
              budget: values.budget || 'Not specified',
              message: values.details.trim(),
            },
          }),
        });

        if (!res.ok) {
          throw new Error(`EmailJS failed with status ${res.status}`);
        }

        setSubmitState({
          status: 'success',
          message: 'Thank you. Your enquiry has been sent successfully via EmailJS.',
        });
        setValues({
          name: '',
          email: '',
          phone: '',
          service: serviceOptions[0],
          website: '',
          budget: '',
          details: '',
        });
      }
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not deliver your enquiry right now. Please try again or reach out directly via email or WhatsApp.',
      });
    }
  }

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8">
      {!providerReady && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">Form Delivery Setup Pending</p>
            <p className="mt-1 text-amber-100/90">
              Because this static site is hosted on GitHub Pages, configure Formspree
              (<code className="text-white">VITE_FORMSPREE_ENDPOINT</code>), EmailJS, or a
              configured <code className="text-white">VITE_CONTACT_EMAIL</code> with{' '}
              <code className="text-white">VITE_FORM_PROVIDER=mailto</code> in{' '}
              <code className="text-white">src/config/brand.ts</code> or{' '}
              <code className="text-white">.env</code> to enable live submissions. Validation still
              works below.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Your Name <span className="text-[#54A5FF]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              placeholder="Full name"
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#A9B8CC]/50 focus:border-[#54A5FF] focus:outline-none"
            />
            {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Email Address <span className="text-[#54A5FF]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#A9B8CC]/50 focus:border-[#54A5FF] focus:outline-none"
            />
            {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Phone / WhatsApp <span className="text-[#54A5FF]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={values.phone}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
              placeholder="+91 … or country code + number"
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#A9B8CC]/50 focus:border-[#54A5FF] focus:outline-none"
            />
            {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Service Interested In <span className="text-[#54A5FF]">*</span>
            </label>
            <select
              id="contact-service"
              name="service"
              required
              value={values.service}
              onChange={(e) => setValues({ ...values, service: e.target.value })}
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white focus:border-[#54A5FF] focus:outline-none"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              {!serviceOptions.includes(values.service) && values.service && (
                <option value={values.service}>{values.service}</option>
              )}
            </select>
            {errors.service && <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-website" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Business Website (Optional)
            </label>
            <input
              id="contact-website"
              name="website"
              type="url"
              value={values.website}
              onChange={(e) => setValues({ ...values, website: e.target.value })}
              placeholder="https://yourbusiness.com"
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#A9B8CC]/50 focus:border-[#54A5FF] focus:outline-none"
            />
            {errors.website && <p className="mt-1.5 text-xs text-rose-400">{errors.website}</p>}
          </div>

          <div>
            <label htmlFor="contact-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
              Project Budget (Optional)
            </label>
            <select
              id="contact-budget"
              name="budget"
              value={values.budget}
              onChange={(e) => setValues({ ...values, budget: e.target.value })}
              className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white focus:border-[#54A5FF] focus:outline-none"
            >
              <option value="">Select an option (optional)</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-details" className="block text-xs font-semibold uppercase tracking-wider text-[#A9B8CC]">
            Project Details <span className="text-[#54A5FF]">*</span>
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={5}
            required
            value={values.details}
            onChange={(e) => setValues({ ...values, details: e.target.value })}
            placeholder="Tell me about your business, your current goals, and what you would like help with."
            className="mt-2 w-full rounded-xl border border-[#54A5FF]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#A9B8CC]/50 focus:border-[#54A5FF] focus:outline-none"
          />
          {errors.details && <p className="mt-1.5 text-xs text-rose-400">{errors.details}</p>}
        </div>

        {submitState.status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{submitState.message}</span>
          </div>
        )}

        {submitState.status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{submitState.message}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={!providerReady || submitState.status === 'submitting'}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition ${
              providerReady
                ? 'btn-primary-gradient cursor-pointer'
                : 'cursor-not-allowed border border-[#54A5FF]/20 bg-[#071426] text-[#A9B8CC]/60'
            }`}
          >
            {brandConfig.form.provider === 'mailto' ? (
              <Mail className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {submitState.status === 'submitting'
                ? 'Sending Enquiry…'
                : brandConfig.form.provider === 'mailto'
                  ? 'Open Pre-Filled Email Enquiry'
                  : providerReady
                    ? 'Send Project Enquiry'
                    : 'Form Delivery Pending Configuration'}
            </span>
          </button>

          <p className="text-xs text-[#A9B8CC]">
            Required fields are marked with <span className="text-[#54A5FF]">*</span>.
          </p>
        </div>
      </form>
    </div>
  );
}
