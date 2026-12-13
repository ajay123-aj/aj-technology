"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import ProductMark from "@/components/ui/ProductMark";
import Icon, { LinkedInIcon, XLogoIcon } from "@/components/Icon";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";
import {
  validateContactInput,
  type ContactFieldErrors,
} from "@/lib/contactValidation";

const inputErr = "!border-red-400/70";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [interest, setInterest] = useState<string>("");
  const subjectRef = useRef<HTMLInputElement>(null);

  // Pre-fill subject from ?subject= (used by product pages)
  useEffect(() => {
    const subject = new URLSearchParams(window.location.search).get("subject");
    if (subject && subjectRef.current) {
      subjectRef.current.value = subject;
      setInterest(subject);
    }
  }, []);

  function pickInterest(name: string) {
    setInterest(name);
    if (subjectRef.current) subjectRef.current.value = name;
  }

  function clearFieldError(field: keyof ContactFieldErrors) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitted(false);
    setFieldErrors({});
    const form = e.currentTarget;
    const fd = new FormData(form);

    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const subject = String(fd.get("subject") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const contactCheck = validateContactInput({ email, phone });
    if (!contactCheck.ok) {
      setFieldErrors(contactCheck.errors);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/aj-web/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
          extra: {},
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        errors?: ContactFieldErrors;
      };

      if (!res.ok) {
        const apiErrors = data.errors;
        if (apiErrors && typeof apiErrors === "object") {
          setFieldErrors({
            ...(typeof apiErrors.email === "string" ? { email: apiErrors.email } : {}),
            ...(typeof apiErrors.phone === "string" ? { phone: apiErrors.phone } : {}),
          });
        }
        setError(
          typeof data.error === "string"
            ? data.error
            : typeof data.message === "string"
              ? data.message
              : `Request failed (${res.status})`
        );
        return;
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const contactItems = [
    { icon: "mail" as const, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: "call" as const, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
    { icon: "map-pin" as const, label: "Visit", value: SITE.location.label },
    { icon: "clock" as const, label: "Response time", value: "Usually within one business day" },
  ];

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contact"
          title={<>Let’s talk about <span className="text-gradient">your next move.</span></>}
          subtitle="Demos, pricing, support or a custom project — send us a message and a real person from our team will get back to you."
        />

        <section className="pb-20 sm:pb-28">
          <div className="container-x grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4">
              {contactItems.map((c, i) => (
                <div key={c.label} className="card reveal flex items-center gap-4 p-5" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="mt-0.5 block truncate font-semibold text-fg hover:text-primary">{c.value}</a>
                    ) : (
                      <p className="mt-0.5 font-semibold text-fg">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="card reveal p-5" style={{ "--d": "240ms" } as React.CSSProperties}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Follow us</p>
                <div className="mt-3 flex gap-2">
                  <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-xl border border-fg/10 text-muted transition hover:border-primary/40 hover:text-fg">
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a href={SITE.social.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="flex h-10 w-10 items-center justify-center rounded-xl border border-fg/10 text-muted transition hover:border-primary/40 hover:text-fg">
                    <XLogoIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="card border-beam reveal p-6 sm:p-8" style={{ "--d": "120ms" } as React.CSSProperties}>
              <h2 className="font-display text-2xl font-bold text-fg">Send us a message</h2>
              <p className="mt-1 text-sm text-muted">Which product are you interested in?</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...PRODUCTS.map((p) => p.name), "Custom project"].map((name) => {
                  const p = PRODUCTS.find((x) => x.name === name);
                  const on = interest === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => pickInterest(name)}
                      aria-pressed={on}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        on ? "border-primary bg-primary/15 text-fg" : "border-fg/10 text-muted hover:border-fg/25 hover:text-fg"
                      }`}
                    >
                      {p ? <span className="h-2 w-2 rounded-full" style={{ background: p.colors[0] }} /> : <Icon name="code" className="h-3 w-3" />}
                      {name}
                    </button>
                  );
                })}
              </div>

              {submitted && !error && !loading && (
                <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400" role="status">
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.5} /> Thanks — your message was sent. We’ll be in touch soon.
                </p>
              )}
              {error && (
                <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300" role="alert">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg">Name</label>
                  <input id="name" name="name" type="text" required disabled={loading} autoComplete="name" className="input" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">Email</label>
                  <input
                    id="email" name="email" type="email" required disabled={loading} autoComplete="email"
                    aria-invalid={fieldErrors.email ? true : undefined}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    onChange={() => clearFieldError("email")}
                    className={`input ${fieldErrors.email ? inputErr : ""}`}
                    placeholder="you@company.com"
                  />
                  {fieldErrors.email && <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-fg">
                    Phone <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="phone" name="phone" type="tel" disabled={loading} autoComplete="tel" inputMode="tel"
                    aria-invalid={fieldErrors.phone ? true : undefined}
                    aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                    onChange={() => clearFieldError("phone")}
                    className={`input ${fieldErrors.phone ? inputErr : ""}`}
                    placeholder="+91 …"
                  />
                  {fieldErrors.phone && <p id="phone-error" className="mt-1 text-sm text-red-500" role="alert">{fieldErrors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-fg">
                    Subject <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input ref={subjectRef} id="subject" name="subject" type="text" disabled={loading} className="input" placeholder="What is this about?" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg">Message</label>
                  <textarea id="message" name="message" rows={5} required disabled={loading} className="input resize-none" placeholder="Tell us a little about your business and what you need…" />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-primary w-full py-3.5 text-base" disabled={loading}>
                    {loading ? "Sending…" : (<>Send message <Icon name="send" className="h-4 w-4" /></>)}
                  </button>
                  <p className="mt-3 text-center text-xs text-muted">We’ll only use your details to reply to your enquiry.</p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Product quick links */}
        <section className="section pt-0">
          <div className="container-x">
            <p className="reveal mb-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">Or jump straight to a product</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PRODUCTS.map((p, i) => (
                <a key={p.slug} href={p.url} target="_blank" rel="noopener noreferrer" className="card card-hover reveal flex items-center gap-3 p-4" style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
                  <ProductMark product={p} size="sm" />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-fg">{p.name}</span>
                  <Icon name="arrow-up-right" className="h-4 w-4 text-muted" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
