"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PageSection from "@/components/layout/PageSection";
import { SITE } from "@/lib/constants";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  // Hidden honeypot field; bots often fill this.
  website?: string;
};

type Status = "idle" | "sending" | "ok" | "error" | "rate-limited";

const STATUS_TEXT: Record<Exclude<Status, "idle" | "sending">, string> = {
  ok: "Message sent. Thank you!",
  error: "Something went wrong. Please try again, or email me directly.",
  "rate-limited": "Too many messages in a short time. Please try again later.",
};

const INPUT =
  "w-full rounded-none border border-outline-variant bg-surface px-3 py-2.5 font-body md:px-3.5 text-body-md text-on-surface placeholder:text-outline transition-state focus:border-primary focus:outline-none aria-[invalid=true]:border-error";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, "Enter your full name"),
        email: z.string().email("Enter a valid email"),
        message: z.string().min(10, "Tell me a bit more (10+ chars)"),
        website: z.string().optional(),
      }),
    [],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactPayload>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (payload) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 429) return setStatus("rate-limited");
      if (!res.ok) return setStatus("error");
      setStatus("ok");
      reset();
    } catch {
      setStatus("error");
    }
  });

  const sending = status === "sending";

  return (
    <PageSection id="contact">
      <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col justify-between gap-gutter-lg lg:col-span-5">
          <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
            <span className="font-label text-label-md uppercase text-primary">07 / Contact</span>
            <h2 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
              Let&apos;s build something extraordinary together.
            </h2>
            <p className="text-pretty font-body text-body-sm text-on-surface-variant md:text-body-md">
              Whether you have a specific project in mind, a full-stack or QA role to
              discuss, or want to collaborate on software quality, bioinformatics, and data
              systems, I&apos;m open to connecting.
            </p>
          </div>

          <address className="flex flex-col gap-gutter-sm not-italic lg:border-t lg:border-outline-variant lg:pt-6">
            <ContactRow
              icon={<MailOutlinedIcon sx={{ fontSize: 20 }} />}
              iconClass="text-primary"
              label="Email"
              href={`mailto:${SITE.email}`}
            >
              {SITE.email}
            </ContactRow>
            <ContactRow
              icon={<LocationOnOutlinedIcon sx={{ fontSize: 20 }} />}
              iconClass="text-secondary"
              label="Location"
            >
              {SITE.location}
            </ContactRow>
          </address>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <form
            onSubmit={onSubmit}
            noValidate
            className="flex flex-1 flex-col border border-strong bg-raised p-gutter-md md:p-gutter-lg lg:p-gutter-xl"
          >
            <fieldset className="flex min-w-0 flex-1 flex-col gap-gutter-md md:gap-gutter-lg" disabled={sending}>
              <legend className="sr-only">Send a message</legend>

              {/* Honeypot field: hidden from humans, attractive to bots. */}
              <input
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
                {...register("website")}
              />

              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                <Field id="contact-name" label="Full Name" error={errors.name?.message}>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    aria-invalid={Boolean(errors.name)}
                    className={INPUT}
                    {...register("name")}
                  />
                </Field>
                <Field id="contact-email" label="Email Address" error={errors.email?.message}>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="ada@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={INPUT}
                    {...register("email")}
                  />
                </Field>
              </div>

              <Field
                id="contact-message"
                label="Your Message"
                error={errors.message?.message}
                grow
              >
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project, team, or role..."
                  aria-invalid={Boolean(errors.message)}
                  className={`${INPUT} min-h-32 flex-1 resize-none`}
                  {...register("message")}
                />
              </Field>

              <div className="flex flex-col gap-gutter-md md:flex-row md:flex-wrap md:items-center md:justify-between">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-gutter-sm border border-primary bg-primary px-5 py-3 font-label text-label-lg text-on-primary transition-state hover:bg-hover-primary hover:text-on-hover-primary disabled:opacity-60 md:w-auto md:px-6"
                >
                  {sending ? "Sending..." : "Send Message"}
                  <SendOutlinedIcon aria-hidden="true" sx={{ fontSize: 18 }} />
                </button>
                <p
                  role="status"
                  aria-live="polite"
                  className={`font-label text-label-md empty:-mt-gutter-md md:min-h-5 md:empty:mt-0 ${
                    status === "ok" ? "text-primary" : "text-error"
                  }`}
                >
                  {status === "idle" || status === "sending" ? "" : STATUS_TEXT[status]}
                </p>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </PageSection>
  );
}

function ContactRow({
  icon,
  iconClass,
  label,
  href,
  children,
}: {
  icon: ReactNode;
  iconClass: string;
  label: string;
  href?: string;
  children: ReactNode;
}) {
  const classes =
    "flex items-center gap-gutter-md border border-outline-variant bg-raised p-3";
  const body = (
    <>
      <span aria-hidden="true" className={iconClass}>
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="font-label text-label-md uppercase text-on-surface-variant">{label}</span>
        <span className="font-title text-title-md text-on-surface">{children}</span>
      </span>
    </>
  );

  return href ? (
    <a href={href} className={`${classes} transition-state hover:border-on-surface`}>
      {body}
    </a>
  ) : (
    <div className={classes}>{body}</div>
  );
}

function Field({
  id,
  label,
  error,
  grow = false,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  /** Let this field take the spare height of the form (used for the message box). */
  grow?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-gutter-xs ${grow ? "flex-1" : ""}`}>
      <label htmlFor={id} className="font-label text-label-md uppercase text-on-surface">
        {label}
      </label>
      {children}
      {error ? <p className="font-label text-label-md text-error">{error}</p> : null}
    </div>
  );
}
