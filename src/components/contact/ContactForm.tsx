"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PhoneInput, { isPossiblePhoneNumber, type Value } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/constants";

type FormStatus = "idle" | "submitting" | "sent" | "error";

const CONTACTS_API_URL =
  process.env.NEXT_PUBLIC_CONTACTS_API_URL?.trim() ||
  "https://backend.inovara.net/api/v1/client/contacts";

const fieldClassName =
  "w-full border-none bg-transparent p-0 py-2.5 font-body text-body-lg text-on-surface placeholder:text-outline/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container disabled:cursor-not-allowed disabled:opacity-55";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [phone, setPhone] = useState<Value>();
  const [senderName, setSenderName] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") {
      successRef.current?.focus();
    }
  }, [status]);

  const resetForm = () => {
    setStatus("idle");
    setStatusMessage("");
    setPhone(undefined);
    setSenderName("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const phoneValue = phone?.trim() ?? "";

    if (!name || !email || !message) {
      setStatus("error");
      setStatusMessage("Please fill in your name, email, and message.");
      return;
    }

    if (phoneValue && !isPossiblePhoneNumber(phoneValue)) {
      setStatus("error");
      setStatusMessage("Enter a valid phone number, or leave it empty.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(CONTACTS_API_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          form_name: "omar henidi website",
          ...(phoneValue ? { phone: phoneValue } : {}),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { status?: string | boolean; message?: string }
        | null;

      const ok =
        response.ok &&
        (payload?.status === true ||
          payload?.status === "true" ||
          payload?.status === undefined);

      if (!ok) {
        throw new Error(payload?.message || "Unable to send your message.");
      }

      setSenderName(name.split(" ")[0] || name);
      setPhone(undefined);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setStatusMessage(`Something went wrong. You can also email ${SITE.email}.`);
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="contact-success flex flex-col items-start outline-none"
        role="status"
        aria-live="polite"
      >
        <div className="mb-stack-lg flex h-14 w-14 items-center justify-center border border-tertiary/35 bg-tertiary/10 text-tertiary">
          <Icon name="check_circle" size={28} strokeWidth={1.5} />
        </div>

        <p className="mb-3 font-ui text-ui-label uppercase tracking-[0.28em] text-tertiary">
          Message sent
        </p>
        <h2 className="mb-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-tight text-on-surface">
          {senderName ? `Thank you, ${senderName}.` : "Thank you."}
        </h2>
        <p className="mb-stack-xl max-w-md font-body text-body-lg leading-relaxed text-on-surface-variant">
          Your message reached Omar. He&apos;ll review it and get back to you soon.
        </p>

        <div className="flex w-full flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
          <button type="button" onClick={resetForm} className="hero-cta-primary w-full min-[480px]:w-auto">
            Send another message
          </button>
          <a
            href={`mailto:${SITE.email}`}
            className="hero-cta-secondary inline-flex w-full items-center justify-center gap-2 min-[480px]:w-auto"
          >
            <Icon name="mail" size={16} />
            Email Omar
          </a>
          <Link
            href="/work"
            className="hero-cta-link group inline-flex items-center justify-center gap-2 min-[480px]:justify-start"
          >
            View work
            <Icon
              name="arrow_forward"
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="space-y-8 md:space-y-10" onSubmit={handleSubmit} noValidate>
      <div className="form-underline group">
        <label htmlFor="contact-name" className="mb-2 block font-ui text-ui-label uppercase tracking-[0.14em] text-on-surface-variant">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Your name"
          disabled={status === "submitting"}
          className={fieldClassName}
        />
      </div>

      <div className="form-underline group">
        <label htmlFor="contact-email" className="mb-2 block font-ui text-ui-label uppercase tracking-[0.14em] text-on-surface-variant">
          Email Address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          disabled={status === "submitting"}
          className={fieldClassName}
        />
      </div>

      <div className="form-underline group">
        <label htmlFor="contact-phone" className="mb-2 block font-ui text-ui-label uppercase tracking-[0.14em] text-on-surface-variant">
          Phone <span className="normal-case tracking-normal text-on-surface-variant/55">(optional)</span>
        </label>
        <PhoneInput
          international
          defaultCountry="EG"
          countryCallingCodeEditable={false}
          value={phone}
          onChange={setPhone}
          disabled={status === "submitting"}
          placeholder="Phone number"
          className="PhoneInput--portfolio"
          numberInputProps={{
            id: "contact-phone",
            autoComplete: "tel",
            className: `PhoneInputInput ${fieldClassName}`,
          }}
        />
      </div>

      <div className="form-underline group">
        <label htmlFor="contact-message" className="mb-2 block font-ui text-ui-label uppercase tracking-[0.14em] text-on-surface-variant">
          Your Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={4}
          placeholder="Say hello..."
          disabled={status === "submitting"}
          className={`${fieldClassName} resize-none`}
        />
      </div>

      <div className="pt-2">
        {status === "error" && statusMessage && (
          <div
            className="mb-5 border border-outline-variant/80 bg-surface-container px-4 py-3 font-body text-body-md text-on-surface-variant"
            role="alert"
          >
            {statusMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="interactive gradient-button inline-flex w-full items-center justify-center gap-3 px-12 py-4 font-ui text-ui-label font-bold uppercase tracking-[0.12em] text-on-primary-container transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
        >
          {status === "submitting" ? (
            <>
              <span className="contact-spinner h-4 w-4 rounded-full border-2 border-on-primary-container/30 border-t-on-primary-container" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Icon name="arrow_forward" size={16} />
            </>
          )}
        </button>

        <p className="mt-4 font-body text-body-md text-on-surface-variant/75">
          Messages are sent securely to Omar via Inovara.
        </p>
      </div>
    </form>
  );
}
