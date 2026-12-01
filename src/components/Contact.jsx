import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import Reveal from './ui/Reveal';
import { CONTACT_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import {
  INITIAL_CONTACT_VALUES,
  validateContactField,
  validateContactForm,
} from '../utils/contactValidation';

const INPUT_BASE =
  'w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-secondary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-secondary-blue/35';

/**
 * Contact section with direct details, social links, client-side form validation,
 * and an explicit frontend-only demonstration submission state.
 */
export function Contact() {
  const [values, setValues] = useState(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const lastSignatureRef = useRef('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }

    if (touched[name]) {
      const fieldError = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateContactField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { isValid, errors: validationErrors, sanitized } = validateContactForm(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (!isValid) {
      setStatus('error');
      setFeedback('Please check the highlighted fields before submitting.');
      return;
    }

    const signature = [
      sanitized.name,
      sanitized.email.toLowerCase(),
      sanitized.subject,
      sanitized.message,
    ].join('|');

    if (lastSignatureRef.current && lastSignatureRef.current === signature) {
      setStatus('error');
      setFeedback('This message was already validated in demo mode. Update it to test again.');
      return;
    }

    lastSignatureRef.current = signature;
    setValues(INITIAL_CONTACT_VALUES);
    setTouched({});
    setErrors({});
    setStatus('success');
    setFeedback(
      `Form validated (frontend demonstration). Email delivery requires a backend or email service—for direct inquiries, please email ${CONTACT_DATA.email}.`
    );
  };

  return (
    <section id="contact" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Details & Social Links */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Contact
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy max-w-md">
                {CONTACT_DATA.heading}
              </h2>
              <p className="mt-4 max-w-md text-body leading-[1.7] text-secondary">
                {CONTACT_DATA.description}
              </p>

              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="group flex items-start gap-3 text-sm text-ink transition-colors duration-200 hover:text-navy"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-pastel text-navy">
                    <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-caption uppercase tracking-[0.1em] text-secondary">
                      Email
                    </span>
                    <span className="font-medium break-all text-navy group-hover:text-secondary-blue">
                      {CONTACT_DATA.email}
                    </span>
                  </span>
                </a>

                <a
                  href={CONTACT_DATA.phoneHref}
                  className="group flex items-start gap-3 text-sm text-ink transition-colors duration-200 hover:text-navy"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-pastel text-navy">
                    <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-caption uppercase tracking-[0.1em] text-secondary">
                      Phone
                    </span>
                    <span className="font-medium text-navy group-hover:text-secondary-blue">
                      {CONTACT_DATA.phone}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-3 text-sm text-ink">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-pastel text-navy">
                    <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-caption uppercase tracking-[0.1em] text-secondary">
                      Location
                    </span>
                    <span className="font-medium text-navy">{CONTACT_DATA.location}</span>
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-eyebrow font-semibold uppercase text-secondary">
                  Social Links
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-navy transition-colors duration-200 hover:border-secondary-blue hover:bg-light-blue"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Frontend Validated Form */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-baseline justify-between border-b border-border pb-4">
                  <p className="text-eyebrow font-semibold uppercase text-navy">
                    Send a Message
                  </p>
                  <span className="text-caption text-secondary">Frontend Demo Form</span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-caption font-semibold uppercase tracking-[0.08em] text-navy"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={[
                        INPUT_BASE,
                        errors.name ? 'border-[#A63A3A]' : 'border-border focus:border-secondary-blue',
                      ].join(' ')}
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-caption text-[#A63A3A]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-caption font-semibold uppercase tracking-[0.08em] text-navy"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={[
                        INPUT_BASE,
                        errors.email ? 'border-[#A63A3A]' : 'border-border focus:border-secondary-blue',
                      ].join(' ')}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-caption text-[#A63A3A]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-caption font-semibold uppercase tracking-[0.08em] text-navy"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Project, internship, or collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={[
                      INPUT_BASE,
                      errors.subject ? 'border-[#A63A3A]' : 'border-border focus:border-secondary-blue',
                    ].join(' ')}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-caption text-[#A63A3A]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-caption font-semibold uppercase tracking-[0.08em] text-navy"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={[
                      INPUT_BASE,
                      'resize-y min-h-[132px]',
                      errors.message ? 'border-[#A63A3A]' : 'border-border focus:border-secondary-blue',
                    ].join(' ')}
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-caption text-[#A63A3A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {feedback && (
                  <div
                    role={status === 'error' ? 'alert' : 'status'}
                    className={[
                      'mt-5 flex items-start gap-2.5 rounded-md border px-4 py-3 text-sm',
                      status === 'success'
                        ? 'border-secondary-blue/50 bg-light-blue text-navy'
                        : 'border-[#A63A3A]/40 bg-[#FDF4F4] text-[#7D2B2B]',
                    ].join(' ')}
                  >
                    {status === 'success' ? (
                      <CheckCircle2
                        size={17}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-secondary-blue"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        size={17}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-[#A63A3A]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <Button type="submit" variant="primary" size="lg" iconLeft={Send}>
                    Send Message
                  </Button>
                  <span className="text-caption text-secondary">
                    Client-side validation active
                  </span>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
