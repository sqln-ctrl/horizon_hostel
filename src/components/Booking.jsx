import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Upload, Loader2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import WhatsAppButton from "./WhatsAppButton";
import FormField, { inputBaseClass } from "./FormField";
import { siteConfig } from "../data/siteConfig";
import { buildBookingMessage, openWhatsApp, defaultInquiryMessage } from "../utils/whatsapp";
import { isValidPakistaniPhone } from "../utils/whatsapp";
import { ALLOWED_IMAGE_TYPES, MAX_FILE_SIZE_MB, validateFile } from "../utils/validation";

export default function Booking() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [fileError, setFileError] = useState(null);
  const [blockedNotice, setBlockedNotice] = useState(null);

  function onFileChange(e) {
    const file = e.target.files?.[0];
    const err = validateFile(file);
    setFileError(err);
  }

  async function onSubmit(data) {
    if (fileError) return;
    setStatus("loading");
    setBlockedNotice(null);

    const message = buildBookingMessage({
      fullName: data.fullName,
      whatsappNumber: data.whatsappNumber,
      roomType: data.roomType,
      moveInDate: data.moveInDate,
      occupation: data.occupation,
      message: data.message,
    });

    // Simulate brief processing before handing off to WhatsApp
    await new Promise((r) => setTimeout(r, 500));

    const result = openWhatsApp(message);
    if (result.blocked) {
      setBlockedNotice(result);
      setStatus("error");
      return;
    }

    setStatus("success");
    reset();
  }

  return (
    <section id="booking" className="section-padding bg-white">
      <div className="container-page">
        <SectionHeader
          label="Book a Bed"
          heading="Interested in Staying With Us?"
          description="Fill the form or message us directly on WhatsApp — we respond within a few hours."
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="card-base p-6 bg-accent-light border-accent/30">
              <h3 className="text-sm font-bold text-primary mb-2">WhatsApp (Fastest Response)</h3>
              <p className="text-2xl font-extrabold text-accent mb-4">{siteConfig.contact.whatsappDisplay}</p>
              <WhatsAppButton message={defaultInquiryMessage} className="w-full" size="md">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>

            <div className="card-base p-6 border-warning/30 bg-warning-light">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-warning" aria-hidden="true" />
                <h3 className="text-sm font-bold text-primary">Advance Payment Required</h3>
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-text-secondary">Bank</dt>
                  <dd className="font-medium text-primary text-right">{siteConfig.payment.bankName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-text-secondary">Account Title</dt>
                  <dd className="font-medium text-primary text-right">{siteConfig.payment.accountTitle}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-text-secondary">Account Number</dt>
                  <dd className="font-medium text-primary text-right break-all">{siteConfig.payment.accountNumber}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-text-secondary">IBAN</dt>
                  <dd className="font-medium text-primary text-right break-all">{siteConfig.payment.iban}</dd>
                </div>
                <div className="flex justify-between gap-2 pt-2 border-t border-warning/30">
                  <dt className="text-text-secondary">Minimum Advance</dt>
                  <dd className="font-bold text-primary text-right">{siteConfig.payment.minimumAdvance}</dd>
                </div>
              </dl>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="lg:col-span-3 card-base p-6 md:p-8 space-y-5"
          >
            <FormField id="fullName" label="Full Name" required error={errors.fullName?.message}>
              <input
                id="fullName"
                type="text"
                placeholder="Your full name"
                className={inputBaseClass}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                {...register("fullName", { required: "Full name is required." })}
              />
            </FormField>

            <FormField id="whatsappNumber" label="WhatsApp Number" required error={errors.whatsappNumber?.message}>
              <input
                id="whatsappNumber"
                type="tel"
                placeholder="+92 3XX XXX XXXX"
                className={inputBaseClass}
                aria-invalid={!!errors.whatsappNumber}
                aria-describedby={errors.whatsappNumber ? "whatsappNumber-error" : undefined}
                {...register("whatsappNumber", {
                  required: "WhatsApp number is required.",
                  validate: (v) => isValidPakistaniPhone(v) || "Enter a valid Pakistani number.",
                })}
              />
            </FormField>

            <div className="grid sm:grid-cols-2 gap-5">
              <FormField id="roomType" label="Room Type">
                <select id="roomType" className={inputBaseClass} {...register("roomType")}>
                  <option value="">Select room type</option>
                  <option value="Single Seater">Single Seater</option>
                  <option value="Two Seater">Two Seater</option>
                  <option value="Three Seater">Three Seater</option>
                  <option value="Four Seater">Four Seater</option>
                  <option value="Not Sure">Not Sure</option>
                </select>
              </FormField>

              <FormField id="moveInDate" label="Expected Move-in">
                <input id="moveInDate" type="date" className={inputBaseClass} {...register("moveInDate")} />
              </FormField>
            </div>

            <FormField id="occupation" label="Occupation">
              <select id="occupation" className={inputBaseClass} {...register("occupation")}>
                <option value="">Select occupation</option>
                <option value="Student">Student</option>
                <option value="Working Professional">Working Professional</option>
                <option value="Other">Other</option>
              </select>
            </FormField>

            <FormField id="message" label="Message">
              <textarea
                id="message"
                rows={3}
                placeholder="Anything else you'd like to share?"
                className={inputBaseClass}
                {...register("message")}
              />
            </FormField>

            <FormField
              id="paymentScreenshot"
              label="Payment Screenshot"
              hint="Upload your payment screenshot here. You can also send it on WhatsApp after submitting this form."
              error={fileError}
            >
              <label
                htmlFor="paymentScreenshot"
                className="flex items-center justify-center gap-2 rounded-[10px] border border-dashed border-border bg-surface px-4 py-6 text-sm text-text-secondary cursor-pointer hover:bg-surface-alt transition-colors"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                Choose a file (JPG, PNG, WEBP — max {MAX_FILE_SIZE_MB}MB)
              </label>
              <input
                id="paymentScreenshot"
                type="file"
                accept={ALLOWED_IMAGE_TYPES.join(",")}
                onChange={onFileChange}
                className="sr-only"
              />
            </FormField>

            <div className="flex items-start gap-3">
              <input
                id="confirmTerms"
                type="checkbox"
                className="mt-1 w-4 h-4 accent-accent shrink-0"
                aria-invalid={!!errors.confirmTerms}
                aria-describedby={errors.confirmTerms ? "confirmTerms-error" : undefined}
                {...register("confirmTerms", { required: "Please confirm you understand the booking terms." })}
              />
              <label htmlFor="confirmTerms" className="text-sm text-text-secondary leading-relaxed">
                I understand that the booking amount is non-refundable upon cancellation. I have already
                confirmed rent, security deposit &amp; registration fee on WhatsApp.
              </label>
            </div>
            {errors.confirmTerms ? (
              <p id="confirmTerms-error" role="alert" className="text-xs font-medium text-red-600 -mt-3">
                {errors.confirmTerms.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[12px] bg-primary text-white px-6 py-4 text-base font-semibold hover:bg-primary-hover transition-colors disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                "Submit Booking Inquiry"
              )}
            </button>

            {status === "success" ? (
              <div className="flex items-center gap-2 text-sm font-medium text-accent bg-accent-light rounded-[10px] px-4 py-3">
                <CheckCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                Inquiry sent to WhatsApp! We'll respond shortly.
              </div>
            ) : null}

            {status === "error" && blockedNotice ? (
              <div className="flex items-start gap-2 text-sm font-medium text-warning bg-warning-light rounded-[10px] px-4 py-3">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Your browser blocked the WhatsApp popup. Please message us directly at{" "}
                  <strong>{blockedNotice.number}</strong> or{" "}
                  <a href={blockedNotice.url} className="underline">
                    tap here to open WhatsApp
                  </a>
                  .
                </span>
              </div>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
