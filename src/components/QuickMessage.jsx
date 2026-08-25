import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertTriangle } from "lucide-react";
import FormField, { inputBaseClass } from "./FormField";
import { buildQuickMessage, openWhatsApp, isValidPakistaniPhone } from "../utils/whatsapp";

export default function QuickMessage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [status, setStatus] = useState("idle");
  const [blockedNotice, setBlockedNotice] = useState(null);

  function onSubmit(data) {
    const message = buildQuickMessage({
      name: data.name,
      whatsappNumber: data.whatsappNumber,
      message: data.message,
    });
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-base p-6 space-y-4 h-full">
      <h3 className="text-base font-bold text-primary">Quick Message</h3>

      <FormField id="qm-name" label="Name" required error={errors.name?.message}>
        <input
          id="qm-name"
          type="text"
          placeholder="Your name"
          className={inputBaseClass}
          {...register("name", { required: "Name is required." })}
        />
      </FormField>

      <FormField id="qm-whatsapp" label="WhatsApp Number" required error={errors.whatsappNumber?.message}>
        <input
          id="qm-whatsapp"
          type="tel"
          placeholder="+92 3XX XXX XXXX"
          className={inputBaseClass}
          {...register("whatsappNumber", {
            required: "WhatsApp number is required.",
            validate: (v) => isValidPakistaniPhone(v) || "Enter a valid Pakistani number.",
          })}
        />
      </FormField>

      <FormField id="qm-message" label="Message" required error={errors.message?.message}>
        <textarea
          id="qm-message"
          rows={3}
          placeholder="How can we help?"
          className={inputBaseClass}
          {...register("message", { required: "Message is required." })}
        />
      </FormField>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-[12px] bg-accent text-white px-5 py-3 text-sm font-semibold hover:bg-accent-hover transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        Send via WhatsApp
      </button>

      {status === "success" ? (
        <div className="flex items-center gap-2 text-sm font-medium text-accent bg-accent-light rounded-[10px] px-4 py-3">
          <CheckCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          Message sent to WhatsApp!
        </div>
      ) : null}

      {status === "error" && blockedNotice ? (
        <div className="flex items-start gap-2 text-sm font-medium text-warning bg-warning-light rounded-[10px] px-4 py-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Popup blocked. Message us directly at <strong>{blockedNotice.number}</strong>.
          </span>
        </div>
      ) : null}
    </form>
  );
}
