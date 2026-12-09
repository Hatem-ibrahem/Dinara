import { FormEvent, useEffect, useState } from 'react';
import { ServiceId } from '../data/dinaraData';
import { Language, Translations } from '../data/translations';

interface ContactSectionProps {
  lang: Language;
  t: Translations;
  selectedService: ServiceId | '';
  onServiceChange: (service: ServiceId | '') => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  service: ServiceId | '';
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactSection({
  lang,
  t,
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    service: selectedService,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(
    null,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmittedRecord(null);
    }
  }, [selectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = t.contactSection.form.errors.fullName;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = t.contactSection.form.errors.email;
    }

    const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
    if (
      !cleanedPhone ||
      cleanedPhone.length < 8 ||
      !/^[+\d]+$/.test(cleanedPhone)
    ) {
      nextErrors.phone = t.contactSection.form.errors.phone;
    }

    if (!data.service) {
      nextErrors.service = t.contactSection.form.errors.service;
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = t.contactSection.form.errors.message;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord(values);
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
    onServiceChange('');
    setErrors({});
    setSubmittedRecord(null);
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Fallback
    }
  };

  const getServiceTitle = (id: ServiceId | '') => {
    const match = t.servicesSection.services.find((s) => s.id === id);
    return match ? match.title : '';
  };

  const contactItems = [
    {
      id: 'email',
      icon: 'mail',
      label: t.contactSection.info.emailLabel,
      value: 'info@dinara.edu',
      dir: 'ltr' as const,
      copyable: true,
      href: 'mailto:info@dinara.edu',
    },
    {
      id: 'phone',
      icon: 'call',
      label: t.contactSection.info.phoneLabel,
      value: '+966 50 000 0000',
      dir: 'ltr' as const,
      copyable: true,
      href: 'tel:+966500000000',
    },
    {
      id: 'location',
      icon: 'location_on',
      label: t.contactSection.info.locationLabel,
      value: t.contactSection.info.locationValue,
    },
    {
      id: 'hours',
      icon: 'schedule',
      label: t.contactSection.info.hoursLabel,
      value: t.contactSection.info.hoursValue,
    },
  ];

  return (
    <section className="bg-surface" id="contact">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info */}
        <div className="lg:col-span-5 flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-label-md">
            {t.contactSection.badge}
          </span>
          <h2
            className="text-headline-lg text-primary-container"
            style={{ textWrap: 'balance' }}
          >
            {t.contactSection.headline}
          </h2>
          <p className="text-body-md text-on-surface-variant">
            {t.contactSection.description}
          </p>

          <div className="flex flex-col gap-4 w-full pt-2">
            {contactItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-label-sm text-on-surface-variant">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        dir={item.dir}
                        className="text-label-lg text-primary-container hover:text-secondary transition-colors block truncate"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        className="text-label-lg text-primary-container"
                        dir={item.dir}
                      >
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.value)}
                    aria-label={`${t.contactSection.info.copy} ${item.label}`}
                    className="px-3 py-1.5 rounded-lg border border-outline-variant text-label-sm text-on-surface-variant hover:text-secondary hover:border-secondary transition-colors shrink-0 whitespace-nowrap"
                  >
                    {copiedId === item.id
                      ? t.contactSection.info.copied
                      : t.contactSection.info.copy}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Contact Form Card */}
        <div className="lg:col-span-7">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm">
            {submittedRecord ? (
              <div
                className={`flex flex-col items-start gap-5 py-4 ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-2xl"
                    aria-hidden="true"
                  >
                    mark_email_read
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-headline-md text-primary-container">
                    {t.contactSection.form.successTitle}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {t.contactSection.form.successDesc} {submittedRecord.fullName}.{' '}
                    {lang === 'ar'
                      ? 'سيتواصل معك فريقنا المختص قريباً بخصوص خدمة'
                      : 'Our specialized team will contact you soon regarding'}{' '}
                    <span className="font-semibold text-primary-container">
                      {getServiceTitle(submittedRecord.service)}
                    </span>
                    .
                  </p>
                </div>

                <div className="w-full bg-surface border border-outline-variant rounded-xl p-4 flex flex-col gap-2 text-body-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-on-surface-variant">
                      {t.contactSection.info.emailLabel}:
                    </span>
                    <span
                      className="text-primary-container font-medium"
                      dir="ltr"
                    >
                      {submittedRecord.email}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-on-surface-variant">
                      {t.contactSection.info.phoneLabel}:
                    </span>
                    <span
                      className="text-primary-container font-medium"
                      dir="ltr"
                    >
                      {submittedRecord.phone}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-on-surface-variant">
                      {t.contactSection.form.service}:
                    </span>
                    <span className="text-primary-container font-medium">
                      {getServiceTitle(submittedRecord.service)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-primary-container text-on-primary hover:bg-secondary transition-colors duration-200 rounded-lg px-6 py-3 text-label-lg whitespace-nowrap"
                >
                  {t.contactSection.form.newMessage}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className={`flex flex-col gap-5 ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-label-lg text-primary-container"
                      htmlFor="full_name"
                    >
                      {t.contactSection.form.fullName}
                    </label>
                    <input
                      className={`w-full bg-surface-container-lowest border rounded-lg px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-secondary focus:ring-2 focus:ring-secondary/25 outline-none transition-all ${
                        errors.fullName
                          ? 'border-error'
                          : 'border-outline-variant'
                      }`}
                      id="full_name"
                      name="full_name"
                      placeholder={t.contactSection.form.fullNamePlaceholder}
                      type="text"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }));
                        if (errors.fullName) {
                          setErrors((prev) => ({
                            ...prev,
                            fullName: undefined,
                          }));
                        }
                      }}
                    />
                    {errors.fullName && (
                      <p className="text-label-md text-error">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-label-lg text-primary-container"
                      htmlFor="email"
                    >
                      {t.contactSection.form.email}
                    </label>
                    <input
                      className={`w-full bg-surface-container-lowest border rounded-lg px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-secondary focus:ring-2 focus:ring-secondary/25 outline-none transition-all ${
                        errors.email ? 'border-error' : 'border-outline-variant'
                      }`}
                      id="email"
                      name="email"
                      dir="ltr"
                      placeholder={t.contactSection.form.emailPlaceholder}
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                    />
                    {errors.email && (
                      <p className="text-label-md text-error">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-label-lg text-primary-container"
                      htmlFor="phone"
                    >
                      {t.contactSection.form.phone}
                    </label>
                    <input
                      className={`w-full bg-surface-container-lowest border rounded-lg px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-secondary focus:ring-2 focus:ring-secondary/25 outline-none transition-all ${
                        errors.phone ? 'border-error' : 'border-outline-variant'
                      }`}
                      id="phone"
                      name="phone"
                      dir="ltr"
                      placeholder={t.contactSection.form.phonePlaceholder}
                      type="tel"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }));
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                    />
                    {errors.phone && (
                      <p className="text-label-md text-error">{errors.phone}</p>
                    )}
                  </div>

                  {/* Service */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-label-lg text-primary-container"
                      htmlFor="service"
                    >
                      {t.contactSection.form.service}
                    </label>
                    <select
                      className={`w-full bg-surface-container-lowest border rounded-lg px-3.5 py-2.5 text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-secondary/25 outline-none transition-all ${
                        errors.service
                          ? 'border-error'
                          : 'border-outline-variant'
                      }`}
                      id="service"
                      name="service"
                      value={values.service}
                      onChange={(e) => {
                        const nextVal = e.target.value as ServiceId | '';
                        setValues((prev) => ({ ...prev, service: nextVal }));
                        onServiceChange(nextVal);
                        if (errors.service) {
                          setErrors((prev) => ({
                            ...prev,
                            service: undefined,
                          }));
                        }
                      }}
                    >
                      <option value="">
                        {t.contactSection.form.servicePlaceholder}
                      </option>
                      {t.servicesSection.services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-label-md text-error">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-label-lg text-primary-container"
                    htmlFor="message"
                  >
                    {t.contactSection.form.message}
                  </label>
                  <textarea
                    className={`w-full bg-surface-container-lowest border rounded-lg px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-secondary focus:ring-2 focus:ring-secondary/25 outline-none transition-all resize-none ${
                      errors.message ? 'border-error' : 'border-outline-variant'
                    }`}
                    id="message"
                    name="message"
                    placeholder={t.contactSection.form.messagePlaceholder}
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                      if (errors.message) {
                        setErrors((prev) => ({
                          ...prev,
                          message: undefined,
                        }));
                      }
                    }}
                  />
                  {errors.message && (
                    <p className="text-label-md text-error">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  className="w-full bg-primary-container text-on-primary hover:bg-secondary transition-colors duration-200 active:scale-95 rounded-lg px-6 py-3.5 text-label-lg shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  type="submit"
                >
                  {t.contactSection.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
