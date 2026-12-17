"use client";

import { useMemo, useState } from "react";
import Typography from "@mui/material/Typography";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Section from "@/components/layout/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import TextArea from "@/components/ui/TextArea";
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
    <Section id="contact">
      <Card component="div" sx={{ borderRadius: 24, p: { xs: 4, md: 8 } }}>
        <div className="grid gap-16 lg:grid-cols-2">
          <header>
            <Typography
              component="h2"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 900,
                fontSize: { xs: 32, md: 36 },
                color: "rgb(var(--color-fg))",
              }}
            >
              Let&apos;s build something{" "}
              <span
                style={{
                  color: "rgb(var(--color-brand-fg))",
                  textDecoration: "underline",
                  textUnderlineOffset: "8px",
                }}
              >
                extraordinary
              </span>{" "}
              together.
            </Typography>
            <Typography sx={{ mt: 2, fontSize: 18, color: "rgb(var(--color-muted))" }}>
              Whether you have a specific project in mind, a role to discuss, or
              just want to talk about software quality, bioinformatics and the
              future of tech, I&apos;m always open to connecting.
            </Typography>

            <address className="mt-12 not-italic">
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-xl bg-[rgb(var(--color-brand)/0.10)] text-[rgb(var(--color-brand-fg))]"
                  >
                    <MailOutlineRoundedIcon />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-tighter text-[rgb(var(--color-muted))]">
                      Email me
                    </p>
                    <a
                      className="font-bold text-[rgb(var(--color-fg))] hover:text-[rgb(var(--color-brand-fg))]"
                      href={`mailto:${SITE.email}`}
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-xl bg-[rgb(var(--color-brand)/0.10)] text-[rgb(var(--color-brand-fg))]"
                  >
                    <LocationOnOutlinedIcon />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-tighter text-[rgb(var(--color-muted))]">
                      Location
                    </p>
                    <p className="font-bold text-[rgb(var(--color-fg))]">{SITE.location}</p>
                  </div>
                </li>
              </ul>
            </address>
          </header>

          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <fieldset className="space-y-6" disabled={sending}>
              <legend className="sr-only">Send a message</legend>

              {/* Honeypot field: hidden from humans, attractive to bots. */}
              <input
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
                {...register("website")}
              />

              <div className="grid gap-6 md:grid-cols-2">
                <Field id="contact-name" label="Full Name" error={errors.name?.message}>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    placeholder="John Doe"
                    error={Boolean(errors.name)}
                    {...register("name")}
                    sx={inputSx}
                  />
                </Field>
                <Field id="contact-email" label="Email Address" error={errors.email?.message}>
                  <Input
                    id="contact-email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    type="email"
                    error={Boolean(errors.email)}
                    {...register("email")}
                    sx={inputSx}
                  />
                </Field>
              </div>

              <Field id="contact-message" label="Your Message" error={errors.message?.message}>
                <TextArea
                  id="contact-message"
                  placeholder="What's on your mind?"
                  rows={4}
                  error={Boolean(errors.message)}
                  {...register("message")}
                  sx={inputSx}
                />
              </Field>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={sending}
                endIcon={<SendRoundedIcon fontSize="small" />}
                sx={{
                  bgcolor: "rgb(var(--color-brand))",
                  "&:hover": { bgcolor: "rgb(var(--color-brand) / 0.9)" },
                  color: "white",
                  fontWeight: 800,
                  py: 2,
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "0 18px 30px -22px rgb(var(--color-brand) / 0.60)",
                }}
              >
                {sending ? "Sending..." : "Send Message"}
              </Button>

              <p
                role="status"
                aria-live="polite"
                className={[
                  "min-h-5 text-sm",
                  status === "ok"
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-rose-700 dark:text-rose-400",
                ].join(" ")}
              >
                {status === "idle" || status === "sending" ? "" : STATUS_TEXT[status]}
              </p>
            </fieldset>
          </form>
        </div>
      </Card>
    </Section>
  );
}

const inputSx = {
  "& .MuiInputBase-root": { borderRadius: "var(--radius-lg)" },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgb(var(--color-border) / 0.12)",
  },
  "& .MuiInputBase-input": { color: "rgb(var(--color-fg))" },
} as const;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-xs font-bold uppercase text-[rgb(var(--color-muted))]"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">{error}</p>
      ) : null}
    </div>
  );
}
