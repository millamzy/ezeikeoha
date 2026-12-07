"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Info,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/lib/data";
import { contactFormSchema, ContactFormData } from "@/lib/validations/contact";
import { submitContactInquiry, ContactActionResult } from "@/app/actions/contact";

export function ContactSection() {
  const [formData, setFormData] = React.useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submissionResult, setSubmissionResult] = React.useState<ContactActionResult | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-specific error as user types
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionResult(null);

    // 1. Client-side Zod validation
    const clientValidation = contactFormSchema.safeParse(formData);
    if (!clientValidation.success) {
      const fieldErrors: Record<string, string> = {};
      clientValidation.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as string;
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = issue.message;
        }
      });
      setFormErrors(fieldErrors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    try {
      // 2. Server Action submission with Server-side Zod and Prisma
      const result = await submitContactInquiry(formData);
      setSubmissionResult(result);

      if (result.success && !result.isDemonstration) {
        // Reset form only on genuine database persistence
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      }
    } catch (err) {
      console.error(err);
      setSubmissionResult({
        success: false,
        message:
          "An unexpected network error occurred while communicating with the server. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
            <span>Secretariat Liaison</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight">
            Stay Connected With Our Family
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Reach out to the Ezeikeoha Ndefo Family Central Secretariat for
            inquiries, genealogy verification, welfare coordination, and general
            correspondence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Official Contact Placeholders */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-forest text-sand-light rounded-2xl p-8 border border-gold/30 shadow-heritage space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white">
                Official Secretariat
              </h3>
              <p className="text-sm text-sand/80 leading-relaxed">
                The administrative secretariat coordinates communications across
                all four family branches and manages official registries.
              </p>

              <div className="space-y-4 pt-2 text-sm text-sand/90">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">
                      Homeland Compound
                    </span>
                    <span className="text-xs text-sand/75">
                      {CONTACT_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">
                      Official Inquiries Email
                    </span>
                    <a
                      href={`mailto:${CONTACT_INFO.primaryEmail}`}
                      className="text-xs text-gold-soft hover:underline"
                    >
                      {CONTACT_INFO.primaryEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">
                      Liaison Telephone
                    </span>
                    <span className="text-xs text-sand/75">
                      {CONTACT_INFO.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">
                      Office Hours
                    </span>
                    <span className="text-xs text-sand/75">
                      {CONTACT_INFO.hours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Note */}
              <div className="p-4 rounded-xl bg-forest-dark/80 border border-forest-light/40 text-xs text-sand/70 flex items-start space-x-2.5">
                <Info className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>
                  All official correspondence is treated with strict confidentiality
                  and directed to designated branch elders.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-sand-border shadow-heritage">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-forest">
                  Send a Message
                </h3>
                <p className="text-xs text-charcoal-muted mt-1">
                  Validated securely with Zod &amp; prepared for PostgreSQL persistence.
                </p>
              </div>

              {/* Submission Notification Banner */}
              {submissionResult && (
                <div
                  className={`p-4 rounded-xl mb-6 border text-sm flex items-start space-x-3 ${
                    submissionResult.success
                      ? submissionResult.isDemonstration
                        ? "bg-amber-50/90 border-amber-300 text-amber-900"
                        : "bg-emerald-50 border-emerald-300 text-emerald-950"
                      : "bg-red-50 border-red-300 text-red-950"
                  }`}
                  role="alert"
                >
                  {submissionResult.success ? (
                    submissionResult.isDemonstration ? (
                      <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    )
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {submissionResult.success
                        ? submissionResult.isDemonstration
                          ? "Frontend Demonstration Completed"
                          : "Inquiry Successfully Transmitted"
                        : "Submission Error"}
                    </p>
                    <p className="text-xs leading-relaxed">
                      {submissionResult.message}
                    </p>
                    {submissionResult.inquiryId && (
                      <p className="text-[11px] font-mono opacity-80">
                        Inquiry Reference: {submissionResult.inquiryId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Chief Emeka Ndefo"
                    className={`w-full h-11 px-4 rounded-lg bg-sand-light border text-sm focus:outline-none focus:ring-2 transition-colors ${
                      formErrors.fullName
                        ? "border-red-400 focus:ring-red-400"
                        : "border-sand-border focus:border-gold focus:ring-gold/30"
                    }`}
                  />
                  {formErrors.fullName && (
                    <p className="text-xs text-red-600 mt-1 font-medium">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                {/* Email & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. emeka@domain.com"
                      className={`w-full h-11 px-4 rounded-lg bg-sand-light border text-sm focus:outline-none focus:ring-2 transition-colors ${
                        formErrors.email
                          ? "border-red-400 focus:ring-red-400"
                          : "border-sand-border focus:border-gold focus:ring-gold/30"
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-red-600 mt-1 font-medium">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full h-11 px-4 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                  >
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Inquiry regarding Annual Gathering 2026"
                    className={`w-full h-11 px-4 rounded-lg bg-sand-light border text-sm focus:outline-none focus:ring-2 transition-colors ${
                      formErrors.subject
                        ? "border-red-400 focus:ring-red-400"
                        : "border-sand-border focus:border-gold focus:ring-gold/30"
                    }`}
                  />
                  {formErrors.subject && (
                    <p className="text-xs text-red-600 mt-1 font-medium">
                      {formErrors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please write your detailed correspondence for the Secretariat..."
                    className={`w-full p-4 rounded-lg bg-sand-light border text-sm focus:outline-none focus:ring-2 transition-colors resize-y ${
                      formErrors.message
                        ? "border-red-400 focus:ring-red-400"
                        : "border-sand-border focus:border-gold focus:ring-gold/30"
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-xs text-red-600 mt-1 font-medium">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    variant="forest"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-w-[200px] shadow-heritage flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin text-gold" />
                        <span>Validating &amp; Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2 text-gold-soft" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
