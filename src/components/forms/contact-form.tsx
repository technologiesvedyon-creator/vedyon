"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import {
  contactFormSchema,
  enquiryCategories,
  type ContactFormValues,
} from "@/lib/validation";
import { siteConfig } from "@/config/site";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      enquiryType: "Custom software",
      challenge: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "We could not deliver your message right now. Please try again or email us directly.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Your enquiry has been delivered to Vedyon Technologies. We will review your requirements and respond shortly.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while submitting your enquiry. Please check your connection or email us directly.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-border-strong bg-bg-elevated p-8 sm:p-10 space-y-5"
      >
        <div className="inline-flex items-center gap-2.5 text-accent">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span className="font-mono text-xs tracking-widest uppercase">
            ENQUIRY RECEIVED
          </span>
        </div>
        <h3 className="font-display text-3xl uppercase text-text-primary">
          THANK YOU FOR REACHING OUT.
        </h3>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          {submitState.message}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setSubmitState({ status: "idle" })}
            className="inline-flex items-center justify-center h-11 px-6 border border-border-strong text-xs font-medium tracking-[0.16em] uppercase text-text-primary hover:border-text-primary transition-colors"
          >
            SEND ANOTHER ENQUIRY
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-border bg-bg-elevated/40 p-6 sm:p-10 space-y-6"
    >
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {submitState.status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="border border-border-strong bg-bg-subtle p-4 flex items-start gap-3 text-sm text-text-primary"
        >
          <AlertCircle
            className="w-5 h-5 text-accent shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p>{submitState.message}</p>
            <p className="text-xs text-text-secondary">
              Direct email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline text-text-primary"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            {...register("name")}
            className="w-full h-12 px-4 bg-bg-primary border border-border-strong text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary transition-colors"
          />
          {errors.name && (
            <p id="error-name" className="text-xs text-accent">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
          >
            Business Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            {...register("email")}
            className="w-full h-12 px-4 bg-bg-primary border border-border-strong text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary transition-colors"
          />
          {errors.email && (
            <p id="error-email" className="text-xs text-accent">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Company Name */}
        <div className="space-y-2">
          <label
            htmlFor="contact-company"
            className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
          >
            Company Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder="Company or organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "error-company" : undefined}
            {...register("company")}
            className="w-full h-12 px-4 bg-bg-primary border border-border-strong text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary transition-colors"
          />
          {errors.company && (
            <p id="error-company" className="text-xs text-accent">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Nature of Enquiry */}
        <div className="space-y-2">
          <label
            htmlFor="contact-enquiry-type"
            className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
          >
            Nature of Enquiry <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-enquiry-type"
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={
              errors.enquiryType ? "error-enquiry-type" : undefined
            }
            {...register("enquiryType")}
            className="w-full h-12 px-4 bg-bg-primary border border-border-strong text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors"
          >
            {enquiryCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p id="error-enquiry-type" className="text-xs text-accent">
              {errors.enquiryType.message}
            </p>
          )}
        </div>
      </div>

      {/* Project or Business Challenge */}
      <div className="space-y-2">
        <label
          htmlFor="contact-challenge"
          className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
        >
          Project or Business Challenge <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-challenge"
          rows={4}
          placeholder="Describe the operational challenge, product objective, or technical system you are looking to build or modernize."
          aria-invalid={Boolean(errors.challenge)}
          aria-describedby={errors.challenge ? "error-challenge" : undefined}
          {...register("challenge")}
          className="w-full p-4 bg-bg-primary border border-border-strong text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary transition-colors resize-y"
        />
        {errors.challenge && (
          <p id="error-challenge" className="text-xs text-accent">
            {errors.challenge.message}
          </p>
        )}
      </div>

      {/* Additional Message */}
      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block font-mono text-[0.72rem] tracking-[0.14em] uppercase text-text-primary"
        >
          Additional Message{" "}
          <span className="text-text-secondary">(Optional)</span>
        </label>
        <textarea
          id="contact-message"
          rows={3}
          placeholder="Timeline considerations, existing stack context, or anything else helpful before our first conversation."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          {...register("message")}
          className="w-full p-4 bg-bg-primary border border-border-strong text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary transition-colors resize-y"
        />
        {errors.message && (
          <p id="error-message" className="text-xs text-accent">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-text-secondary">
          Direct delivery to {siteConfig.email}.
        </p>
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 h-12 px-8 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>SENDING ENQUIRY...</span>
            </>
          ) : (
            <>
              <span>SEND ENQUIRY</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
