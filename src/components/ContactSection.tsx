import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DATA } from '../data/siteData';
import { supabase } from '../lib/supabase';
import { EyebrowBadge, PrimaryButton, Reveal } from './ui/Primitives';

export const ContactSection: React.FC = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Sync :user-invalid fallback & ARIA invalid/describedby states per modern-web-guidance
  useEffect(() => {
    const form = formRef.current;
    if (!form || submitted) return;

    const dirtyMap = new WeakMap<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const announcedSet = new WeakSet<Element>();
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    let timerId: number | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncControl = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      announce = false,
      forceInvalidCheck = false
    ) => {
      const isValid = el.validity.valid;
      let showInvalid = false;

      if (supportsUserInvalid && !forceInvalidCheck) {
        showInvalid = el.matches(':user-invalid');
      } else {
        const st = dirtyMap.get(el);
        showInvalid = Boolean((forceInvalidCheck || st?.hasBlurred) && !isValid);
        el.classList.toggle('user-invalid-fallback', showInvalid);
        el.classList.toggle('user-valid-fallback', Boolean(st?.hasBlurred && isValid));
      }

      if (showInvalid) {
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        if (announce && !announcedSet.has(el)) {
          announcedSet.add(el);
          const errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;
          const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() ?? '';
          const msg = errorEl?.textContent?.trim() ?? 'Invalid input';
          window.clearTimeout(timerId);
          setLiveMessage('');
          timerId = window.setTimeout(() => {
            setLiveMessage(`${labelText}: ${msg}`);
          }, 400);
        }
      } else {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        announcedSet.delete(el);
      }
    };

    const controls = form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('input, select, textarea');
    controls.forEach((ctrl) => {
      if (!ctrl.hasAttribute('aria-invalid')) {
        ctrl.setAttribute('aria-invalid', 'false');
      }
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        const st = dirtyMap.get(target) ?? { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyMap.set(target, st);
        syncControl(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        const st = dirtyMap.get(target) ?? { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        dirtyMap.set(target, st);
        syncControl(target, false);
      }
    };

    const onChange = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLSelectElement) {
        const st = dirtyMap.get(target) ?? { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        st.hasBlurred = true;
        dirtyMap.set(target, st);
        syncControl(target, true);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        dirtyMap.set(target, { hasInteracted: true, hasBlurred: true });
        announcedSet.add(target);
        syncControl(target, false, true);
      }
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      window.clearTimeout(timerId);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitError(null);

    if (!form.checkValidity()) {
      const controls = form.querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >('input, select, textarea');
      let firstInvalid: HTMLElement | null = null;

      controls.forEach((ctrl) => {
        if (!ctrl.validity.valid) {
          ctrl.dispatchEvent(new Event('invalid', { bubbles: false, cancelable: true }));
          if (!firstInvalid) firstInvalid = ctrl;
        }
      });

      if (firstInvalid) {
        (firstInvalid as HTMLElement).focus();
        setLiveMessage('Please fix the highlighted required fields before submitting.');
      }
      return;
    }

    const formData = new FormData(form);
    setSubmitting(true);

    try {
      const { error } = await supabase.from('contact_requests').insert([
        {
          full_name: String(formData.get('fullName') ?? '').trim(),
          phone: String(formData.get('phone') ?? '').trim(),
          email: String(formData.get('email') ?? '').trim(),
          service_needed: String(formData.get('service') ?? '').trim(),
          message: String(formData.get('message') ?? '').trim(),
        },
      ]);

      if (error) {
        throw error;
      }

      setSubmitted(true);
      setLiveMessage('Thank you! Your plumbing service request has been submitted.');
    } catch {
      const errMsg =
        'Unable to send your request right now. Please try again or call (123) 456-7890.';
      setSubmitError(errMsg);
      setLiveMessage(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="cta" className="py-20 md:py-[100px] bg-page">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy & Contact Details */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Reveal>
              <EyebrowBadge text={CONTACT_DATA.eyebrow} />
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="heading-h2-contact text-navy mt-4">{CONTACT_DATA.h2}</h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-4 text-[16px] leading-[1.6] text-navy/80">
                {CONTACT_DATA.body}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 w-full flex flex-col gap-4">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="group flex items-center gap-4 rounded-[16px] bg-white p-4 shadow-soft border border-navy/5 transition-all duration-200 hover:border-accent"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(206,104,55,0.14)] text-accent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-heading text-[12px] uppercase tracking-wider text-navy/60 font-medium">
                      Email Us
                    </div>
                    <div className="font-heading text-[15px] font-semibold text-navy group-hover:text-accent transition-colors">
                      {CONTACT_DATA.email}
                    </div>
                  </div>
                </a>

                <a
                  href={CONTACT_DATA.phoneHref}
                  className="group flex items-center gap-4 rounded-[16px] bg-white p-4 shadow-soft border border-navy/5 transition-all duration-200 hover:border-accent"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(206,104,55,0.14)] text-accent">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-heading text-[12px] uppercase tracking-wider text-navy/60 font-medium">
                      Call Now
                    </div>
                    <div className="font-heading text-[15px] font-semibold text-navy group-hover:text-accent transition-colors">
                      {CONTACT_DATA.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-[16px] bg-warm p-4 border border-navy/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-accent">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-heading text-[12px] uppercase tracking-wider text-navy/60 font-medium">
                      Service Area
                    </div>
                    <div className="font-heading text-[15px] font-semibold text-navy">
                      {CONTACT_DATA.serviceArea}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[20px] bg-white p-6 sm:p-8 md:p-10 shadow-soft border border-navy/5">
                {/* Single polite live region for form announcements */}
                <div aria-live="polite" className="visually-hidden">
                  {liveMessage}
                </div>

                {submitted ? (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="py-12 text-center flex flex-col items-center"
                  >
                    <motion.div
                      initial={prefersReduced ? false : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(206,104,55,0.14)] text-accent"
                    >
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </motion.div>
                    <h3 className="mt-5 font-heading text-[24px] font-semibold text-navy">
                      Request Received!
                    </h3>
                    <p className="mt-2 max-w-[420px] text-[15.5px] text-navy/75">
                      Thanks for reaching out to Hydrowell Plumbing. A licensed team member will contact you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setLiveMessage('');
                      }}
                      className="mt-6 rounded-[10px] border border-navy/15 px-5 py-2.5 font-heading text-[14px] font-medium text-navy hover:border-accent hover:text-accent transition-colors"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="contact-form-heading"
                    className="flex flex-col gap-5"
                  >
                    <h3 id="contact-form-heading" className="visually-hidden">
                      Request plumbing service
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="full-name"
                          className="font-heading text-[13.5px] font-medium text-navy mb-2"
                        >
                          Full Name <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="full-name"
                          name="fullName"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="name"
                          enterKeyHint="next"
                          placeholder="Jane Doe"
                          data-error="full-name-error"
                          className="hw-input px-3.5 py-2.5"
                        />
                        <div id="full-name-error" className="error-msg">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Please enter your full name.</span>
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="phone"
                          className="font-heading text-[13.5px] font-medium text-navy mb-2"
                        >
                          Phone Number <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          minLength={7}
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          placeholder="(123) 456-7890"
                          data-error="phone-error"
                          className="hw-input px-3.5 py-2.5"
                        />
                        <div id="phone-error" className="error-msg">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Please enter a valid phone number.</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email Address */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="email"
                          className="font-heading text-[13.5px] font-medium text-navy mb-2"
                        >
                          Email Address <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          placeholder="you@example.com"
                          data-error="email-error"
                          className="hw-input px-3.5 py-2.5"
                        />
                        <div id="email-error" className="error-msg">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Enter an email address in the format you@example.com.</span>
                        </div>
                      </div>

                      {/* Service Needed */}
                      <div className="flex flex-col">
                        <label
                          htmlFor="service"
                          className="font-heading text-[13.5px] font-medium text-navy mb-2"
                        >
                          Service Needed <span className="text-accent" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          defaultValue=""
                          data-error="service-error"
                          className="hw-input px-3.5 py-2.5 cursor-pointer"
                        >
                          <option value="" disabled>
                            Select a service...
                          </option>
                          {CONTACT_DATA.servicesList.map((srv) => (
                            <option key={srv} value={srv}>
                              {srv}
                            </option>
                          ))}
                        </select>
                        <div id="service-error" className="error-msg">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Please choose a plumbing service.</span>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="message"
                        className="font-heading text-[13.5px] font-medium text-navy mb-2"
                      >
                        Message <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={8}
                        rows={4}
                        placeholder="Describe your plumbing issue or project..."
                        data-error="message-error"
                        className="hw-input px-3.5 py-3 resize-y"
                      />
                      <div id="message-error" className="error-msg">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Please describe how we can help (at least 8 characters).</span>
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <PrimaryButton
                        label={submitting ? 'Submitting...' : 'Submit'}
                        type="submit"
                        disabled={submitting}
                        fullWidth
                      />
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
