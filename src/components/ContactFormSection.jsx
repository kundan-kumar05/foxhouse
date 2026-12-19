import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Send,
  RotateCcw,
} from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { Reveal } from './MotionPrimitives';

export default function ContactFormSection({ compact = false }) {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      companyName: '',
      businessEmail: '',
      phoneNumber: '',
      industry: '',
      servicesRequired: [],
      message: '',
    },
  });

  const selectedServices = watch('servicesRequired') || [];

  const toggleService = (serviceTitle) => {
    const next = selectedServices.includes(serviceTitle)
      ? selectedServices.filter((s) => s !== serviceTitle)
      : [...selectedServices, serviceTitle];
    setValue('servicesRequired', next, { shouldValidate: true });
  };

  const onSubmit = async (data) => {
    // Simulated frontend submit delay for realistic UX
    await new Promise((r) => setTimeout(r, 350));
    setSubmittedData(data);
  };

  const handleReset = () => {
    setSubmittedData(null);
    reset();
  };

  return (
    <section id="contact-form" className={`${compact ? 'py-20' : 'py-16 lg:py-24'} bg-warm-grey`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Placeholders */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-fox-copper rounded-full" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-fox-copper">
                  Connect With Us
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                Let&apos;s Discuss Your <span className="text-fox-copper">Growth Roadmap</span>
              </h2>
              <p className="mt-4 text-base text-slate-muted leading-relaxed">
                Share your industry context, commercial priorities, and where your
                marketing needs sharper alignment. Our team will structure a focused
                discovery conversation around your business.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-white rounded-2xl border border-warm-grey-dark p-6 sm:p-7 space-y-5 shadow-card">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  Corporate Contact Details (Placeholders)
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-warm-grey flex items-center justify-center text-fox-copper shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-muted">
                      Business Email
                    </div>
                    <div className="text-sm font-medium text-charcoal mt-0.5">
                      {BRAND.contact.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-warm-grey flex items-center justify-center text-fox-copper shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-muted">
                      Phone Number
                    </div>
                    <div className="text-sm font-medium text-charcoal mt-0.5">
                      {BRAND.contact.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-warm-grey flex items-center justify-center text-fox-copper shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-muted">
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-charcoal mt-0.5">
                      {BRAND.contact.linkedinLabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-warm-grey flex items-center justify-center text-fox-copper shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-muted">
                      Office Location
                    </div>
                    <div className="text-sm font-medium text-charcoal mt-0.5">
                      {BRAND.contact.location}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="bg-white rounded-3xl border border-warm-grey-dark p-6 sm:p-10 shadow-card">
                {submittedData ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="mx-auto w-14 h-14 rounded-full bg-fox-copper/10 text-fox-copper flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-charcoal">
                      Inquiry Received
                    </h3>
                    <p className="text-slate-muted max-w-md mx-auto text-sm sm:text-base">
                      Thank you, <span className="font-semibold text-charcoal">{submittedData.fullName}</span>. Your
                      inquiry for <span className="font-semibold text-charcoal">{submittedData.companyName}</span> has
                      been validated and recorded in this demonstration session.
                    </p>

                    <div className="bg-warm-grey rounded-2xl p-5 text-left text-sm space-y-2 max-w-lg mx-auto">
                      <div>
                        <span className="font-semibold text-charcoal">Industry:</span>{' '}
                        <span className="text-slate-muted">{submittedData.industry}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-charcoal">Business Email:</span>{' '}
                        <span className="text-slate-muted">{submittedData.businessEmail}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-charcoal">Services Selected:</span>{' '}
                        <span className="text-slate-muted">
                          {submittedData.servicesRequired.join(', ')}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-white text-sm font-semibold hover:bg-fox-copper transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Full Name <span className="text-fox-copper">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          placeholder="e.g., Rajesh Kulkarni"
                          {...register('fullName', {
                            required: 'Please enter your full name.',
                            minLength: {
                              value: 2,
                              message: 'Name must be at least 2 characters.',
                            },
                          })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all ${
                            errors.fullName ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.fullName.message}</span>
                          </p>
                        )}
                      </div>

                      {/* Company Name */}
                      <div>
                        <label
                          htmlFor="companyName"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Company Name <span className="text-fox-copper">*</span>
                        </label>
                        <input
                          id="companyName"
                          type="text"
                          placeholder="e.g., Apex Precision Components"
                          {...register('companyName', {
                            required: 'Please enter your company name.',
                          })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all ${
                            errors.companyName ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                          }`}
                        />
                        {errors.companyName && (
                          <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.companyName.message}</span>
                          </p>
                        )}
                      </div>

                      {/* Business Email */}
                      <div>
                        <label
                          htmlFor="businessEmail"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Business Email <span className="text-fox-copper">*</span>
                        </label>
                        <input
                          id="businessEmail"
                          type="email"
                          placeholder="name@company.com"
                          {...register('businessEmail', {
                            required: 'Please enter your business email.',
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: 'Please enter a valid email address.',
                            },
                          })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all ${
                            errors.businessEmail ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                          }`}
                        />
                        {errors.businessEmail && (
                          <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.businessEmail.message}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="phoneNumber"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Phone Number <span className="text-fox-copper">*</span>
                        </label>
                        <input
                          id="phoneNumber"
                          type="tel"
                          placeholder="+00 000 000 0000"
                          {...register('phoneNumber', {
                            required: 'Please enter a contact phone number.',
                            pattern: {
                              value: /^[0-9+\-\s()]{7,20}$/,
                              message: 'Please enter a valid phone number.',
                            },
                          })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all ${
                            errors.phoneNumber ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                          }`}
                        />
                        {errors.phoneNumber && (
                          <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.phoneNumber.message}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Industry Dropdown */}
                    <div>
                      <label
                        htmlFor="industry"
                        className="block text-sm font-semibold text-charcoal mb-1.5"
                      >
                        Industry <span className="text-fox-copper">*</span>
                      </label>
                      <select
                        id="industry"
                        {...register('industry', {
                          required: 'Please select your industry.',
                        })}
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all ${
                          errors.industry ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                        }`}
                      >
                        <option value="">Select your industry</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Automotive">Automotive &amp; EV Ecosystem</option>
                        <option value="Agriculture & Agro-based Industries">
                          Agriculture &amp; Agro-based Industries
                        </option>
                        <option value="Other B2B / Industrial">Other B2B / Industrial</option>
                      </select>
                      {errors.industry && (
                        <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.industry.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Services Required */}
                    <div>
                      <input
                        type="hidden"
                        {...register('servicesRequired', {
                          validate: (val) =>
                            (val && val.length > 0) ||
                            'Please select at least one service area.',
                        })}
                      />
                      <span className="block text-sm font-semibold text-charcoal mb-2">
                        Services Required <span className="text-fox-copper">*</span>
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {SERVICES.map((svc) => {
                          const active = selectedServices.includes(svc.title);
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => toggleService(svc.title)}
                              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                                active
                                  ? 'bg-fox-copper text-white border-fox-copper shadow-sm'
                                  : 'bg-warm-grey/60 text-charcoal border-warm-grey-dark hover:border-fox-copper/60'
                              }`}
                            >
                              {svc.title}
                            </button>
                          );
                        })}
                      </div>
                      {errors.servicesRequired && (
                        <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.servicesRequired.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-charcoal mb-1.5"
                      >
                        Message <span className="text-fox-copper">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Tell us briefly about your business, markets, and growth goals..."
                        {...register('message', {
                          required: 'Please share a brief overview of your requirements.',
                          minLength: {
                            value: 15,
                            message: 'Please provide at least 15 characters so we can prepare effectively.',
                          },
                        })}
                        className={`w-full rounded-xl border px-4 py-3 text-sm bg-warm-grey/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-fox-copper/30 transition-all resize-none ${
                          errors.message ? 'border-fox-copper' : 'border-warm-grey-dark focus:border-fox-copper'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-fox-copper flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.message.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-fox-copper hover:bg-deep-copper disabled:opacity-60 text-white font-semibold px-8 py-3.5 text-sm sm:text-base transition-all duration-300 shadow-copper hover:-translate-y-0.5"
                    >
                      <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
