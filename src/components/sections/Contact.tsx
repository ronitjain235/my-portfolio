"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { profile } from "@/data/profile";
import { contactSchema, type ContactField } from "@/lib/validation";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Stage, StageHeading } from "@/components/ui/Stage";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

type Errors = Partial<Record<ContactField, string>>;

const fields: { name: ContactField; label: string; type?: string; autoComplete?: string; textarea?: boolean }[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message", textarea: true },
];

function firstErrors(fe: Partial<Record<string, string[] | undefined>>): Errors {
  const out: Errors = {};
  for (const f of fields) if (fe[f.name]?.[0]) out[f.name] = fe[f.name]![0];
  return out;
}

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  const validateField = (name: ContactField, value: string) => {
    const r = contactSchema.shape[name].safeParse(value);
    setErrors((e) => ({ ...e, [name]: r.success ? undefined : r.error.issues[0]?.message }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs = firstErrors(z.flattenError(parsed.error).fieldErrors);
      setErrors(errs);
      const first = fields.find((f) => errs[f.name]);
      if (first) (form.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string; fields?: Record<string, string[]> }
        | null;
      if (res.ok && json?.ok) {
        setStatus({ kind: "success" });
        form.reset();
      } else {
        if (json?.fields) setErrors(firstErrors(json.fields));
        setStatus({ kind: "error", message: json?.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again." });
    }
  }

  const inputBase =
    "peer w-full rounded-lg border bg-sky px-4 pb-3 pt-6 text-base text-navy outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder-transparent focus:bg-paper focus:shadow-[0_0_0_3px_rgb(196_86_26/0.18)]";

  return (
    <Stage id="contact" side="right" wide final>
      <StageHeading
        id="contact"
        eyebrow="08 · Contact"
        note="Whether it's a role, a project, or a question, my inbox is open. I usually reply within a couple of days."
      >
        Say hello
      </StageHeading>

      <ul data-step className="grid gap-2 sm:grid-cols-3" aria-label="Contact links">
        {[
          { href: `mailto:${profile.email}`, label: profile.email, icon: <Mail className="size-5" />, k: "Email" },
          { href: profile.links.linkedin, label: "in/ronit-jain", icon: <LinkedinIcon className="size-5" />, k: "LinkedIn" },
          { href: profile.links.github, label: `@${profile.githubUser}`, icon: <GithubIcon className="size-5" />, k: "GitHub" },
        ].map((c) => (
          <li key={c.k} className="min-w-0">
            <a
              href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="panel group flex min-h-14 items-center gap-3 p-3 transition-colors hover:border-ocean"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brick text-paper">{c.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="eyebrow block text-[0.65rem]">{c.k}</span>
                <span className="block truncate text-sm text-navy">{c.label}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-dim group-hover:text-ocean" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <form
        data-step
        noValidate
        onSubmit={onSubmit}
        className="panel relative mt-4 p-5 md:p-7"
        aria-describedby="form-status"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="heading-script text-3xl text-ocean">Drop me a note</p>
          <span className="inline-flex items-center gap-2 text-xs text-slate">
            <span className="size-2 animate-pulse-dot rounded-full bg-ok" aria-hidden />
            Open to full-time roles &amp; freelance work
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => {
            const err = errors[f.name];
            const id = `contact-${f.name}`;
            const common = {
              id,
              name: f.name,
              placeholder: f.label,
              autoComplete: f.autoComplete,
              "aria-invalid": !!err,
              "aria-describedby": err ? `${id}-err` : undefined,
              onBlur: (e: { target: { value: string } }) => e.target.value && validateField(f.name, e.target.value),
              onChange: (e: { target: { value: string } }) => err && validateField(f.name, e.target.value),
              className: `${inputBase} ${err ? "border-err/60" : "border-frost focus:border-ocean"}`,
            };
            return (
              <div key={f.name} className={`relative ${f.textarea || f.name === "subject" ? "sm:col-span-2" : ""}`}>
                {f.textarea ? (
                  <textarea {...common} rows={5} className={`${common.className} resize-y`} />
                ) : (
                  <input {...common} type={f.type ?? "text"} />
                )}
                <label
                  htmlFor={id}
                  className="pointer-events-none absolute left-4 top-2 text-xs text-slate transition-all duration-200 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-ocean"
                >
                  {f.label}
                </label>
                <AnimatePresence>
                  {err && (
                    <motion.p
                      id={`${id}-err`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 flex items-center gap-1.5 text-sm text-err"
                    >
                      <CircleAlert className="size-3.5" /> {err}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {/* Honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div id="form-status" role="status" aria-live="polite" className="min-h-6 text-sm">
            {status.kind === "success" && (
              <span className="flex items-center gap-2 text-ok">
                <CircleCheck className="size-4" /> Message sent. Thanks, I&apos;ll get back to you soon.
              </span>
            )}
            {status.kind === "error" && (
              <span className="flex items-start gap-2 text-err">
                <CircleAlert className="mt-0.5 size-4 shrink-0" /> {status.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={status.kind === "sending"}
            className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-ocean px-7 text-sm font-medium text-paper transition-colors hover:bg-navy disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {status.kind === "sending" ? (
              <>
                <LoaderCircle className="size-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send message
                <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </Stage>
  );
}
