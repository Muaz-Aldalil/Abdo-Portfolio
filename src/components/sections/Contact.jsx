/*
 * Contact.jsx — Contact Section with Form
 *
 * Dual-purpose section: shows contact info + inline contact form.
 * The form handles all 4 states: idle, loading, success, error.
 * Validates client-side before submission.
 *
 * Where used: App.jsx — rendered as the sixth and last section before Footer
 * Calls: useInView, submitContactForm service, Button, Toast, validators
 *
 * States:
 *   idle:     Form ready for input
 *   loading:  Submitting to backend (spinner on submit button)
 *   success:  Shows toast notification + resets form
 *   error:    Shows toast notification with error message
 *   validation: Inline errors under each field
 *
 * Ready for backend:
 *   submitContactForm() in src/services/contactService.js POSTs to /contact.
 *   Currently simulates a successful response. Uncomment API lines when ready.
 */

import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { submitContactForm } from '../../services/contactService';
import { validateRequired, validateEmail, validateMinLength, validateForm } from '../../utils/validators';
import Button from '../ui/Button';
import Toast from '../ui/Toast';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const VALIDATION_RULES = {
  name: [(v) => validateRequired(v, 'Name')],
  email: [validateEmail],
  subject: [(v) => validateRequired(v, 'Subject')],
  message: [(v) => validateRequired(v, 'Message'), (v) => validateMinLength(v, 10, 'Message')],
};

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [cooldown, setCooldown] = useState(false); // prevent rapid resubmit
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });

  /**
   * showToast — Display a temporary notification
   *
   * Called after successful submission or on error.
   */
  const showToast = (message, type = 'info') => {
    setToast({ visible: true, message, type });
  };

  /**
   * handleChange — Update form field value and clear its error
   *
   * Called from: each input's onChange
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setStatus('idle');
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  /**
   * handleSubmit — Validate and send the form
   *
   * Called from: form onSubmit
   * Flow: validate → set errors if invalid → submit → show toast → reset
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // === Validate all fields ===
    const validationErrors = validateForm(form, VALIDATION_RULES);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // === Rate limiting cooldown ===
    if (cooldown) {
      showToast('Please wait a moment before sending another message.', 'info');
      return;
    }

    // === Submit ===
    setStatus('loading');
    try {
      const result = await submitContactForm(form);
      setStatus('success');
      showToast(result.message || 'Message sent successfully!', 'success');
      setForm(INITIAL_FORM);
      setCooldown(true);
      setTimeout(() => setCooldown(false), 10000);
    } catch (err) {
      setStatus('error');
      showToast(err.message || 'Failed to send message. Please try again.', 'error');
    }
  };

  /**
   * renderField — Render a single form field with label, input, and error
   *
   * Helper to reduce repetition. Each field type is handled by the `as` prop.
   *
   * @param {string} name — Field name (maps to form state + validation)
   * @param {string} label — Human-readable label
   * @param {string} type — Input type (text, email) or 'textarea'
   * @param {object} opts — { placeholder, rows (for textarea) }
   */
  const renderField = (name, label, type = 'text', opts = {}) => {
    const isTextarea = type === 'textarea';
    const Tag = isTextarea ? 'textarea' : 'input';
    const inputType = isTextarea ? undefined : type;

    return (
      <div>
        <label htmlFor={`contact-${name}`} className="block text-sm font-medium text-slate-300 mb-1.5">
          {label}
        </label>
        <Tag
          id={`contact-${name}`}
          name={name}
          type={inputType}
          value={form[name]}
          onChange={handleChange}
          placeholder={opts.placeholder || ''}
          rows={opts.rows || undefined}
          required={opts.required || false}
          disabled={status === 'loading'}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `error-${name}` : undefined}
          className={`w-full px-4 py-2.5 text-sm bg-slate-800/50 border rounded-lg text-slate-100 placeholder-slate-500 transition-colors
            disabled:opacity-50 disabled:cursor-not-allowed
            focus:outline-none focus:ring-1
            ${
              errors[name]
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-700/50 focus:border-primary-500 focus:ring-primary-500'
            }`}
        />
        {errors[name] && (
          <p id={`error-${name}`} className="mt-1 text-xs text-red-400" role="alert">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="contact" ref={ref} className="section-padding">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">Get In Touch</h2>
          <p className="section-subheading mx-auto">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-4xl mx-auto">
          {/* === Contact Info (2/5 width) === */}
          <div
            className={`lg:col-span-2 space-y-6 transition-all duration-700 ease-out delay-200 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-start gap-4 group transition-all duration-200 hover:-translate-x-1">
              <div className="shrink-0 h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center transition-all duration-200 group-hover:bg-primary-500/20 group-hover:scale-110">
                <svg className="h-5 w-5 text-primary-400 transition-all duration-200 group-hover:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Email</h3>
                <a href="mailto:hello@abdo.dev" className="text-sm text-slate-400 hover:text-primary-400 transition-colors">
                  hello@abdo.dev
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 group transition-all duration-200 hover:-translate-x-1">
              <div className="shrink-0 h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center transition-all duration-200 group-hover:bg-primary-500/20 group-hover:scale-110">
                <svg className="h-5 w-5 text-primary-400 transition-all duration-200 group-hover:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Location</h3>
                <p className="text-sm text-slate-400">Remote / Worldwide</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group transition-all duration-200 hover:-translate-x-1">
              <div className="shrink-0 h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center transition-all duration-200 group-hover:bg-primary-500/20 group-hover:scale-110">
                <svg className="h-5 w-5 text-primary-400 transition-all duration-200 group-hover:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Availability</h3>
                <p className="text-sm text-slate-400">Open to freelance & full-time</p>
              </div>
            </div>
          </div>

          {/* === Contact Form (3/5 width) === */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`lg:col-span-3 space-y-5 transition-all duration-700 ease-out delay-300 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {renderField('name', 'Name', 'text', { placeholder: 'Your name', required: true })}
              {renderField('email', 'Email', 'email', { placeholder: 'you@example.com', required: true })}
            </div>
            {renderField('subject', 'Subject', 'text', { placeholder: 'What is this about?', required: true })}
            {renderField('message', 'Message', 'textarea', { placeholder: 'Tell me about your project...', rows: 5, required: true })}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={status === 'loading'}
              className="w-full sm:w-auto"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </div>
      </div>

      {/* === Toast Notification === */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </section>
  );
}
