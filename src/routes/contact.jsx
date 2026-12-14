import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import { configuredChannels, siteConfig } from "@/lib/siteConfig";
import { serviceOptions } from "@/lib/servicesData";

export const Route = createFileRoute("/contact")({
  validateSearch: (search) => ({ service: search.service, intent: search.intent }),
  head: () => ({
    meta: [
      { title: "Contact Us — Feelora Films and Photography" },
      {
        name: "description",
        content:
          "Send a booking enquiry or ask for a quote. Tell us the date, the place and what you're planning, and the studio replies with availability and a quote.",
      },
    ],
  }),
  component: ContactPage,
});

const inputClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary";

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[11px] text-primary">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function ContactPage() {
  const { service: serviceParam, intent: intentParam } = Route.useSearch();
  const [form, setForm] = useState(() => ({
    name: "",
    email: "",
    phone: "",
    service: serviceOptions.some((option) => option.id === serviceParam) ? serviceParam : "",
    date: "",
    location: "",
    message: "",
  }));
  const [enquiry, setEnquiry] = useState(intentParam === "booking" ? "booking" : "quote");
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!serviceParam || !serviceOptions.some((option) => option.id === serviceParam)) return;
    setForm((previous) => ({ ...previous, service: serviceParam }));
  }, [serviceParam]);

  useEffect(() => {
    if (intentParam === "booking" || intentParam === "quote") setEnquiry(intentParam);
  }, [intentParam]);

  const update = (key) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const serviceLabel =
    serviceOptions.find((option) => option.id === form.service)?.label ?? "Not chosen yet";
  const intentLabel = enquiry === "booking" ? "Booking enquiry" : "Quote request";

  const enquiryText = () =>
    [
      `${intentLabel} — ${serviceLabel}`,
      `Name: ${form.name.trim()}`,
      form.email.trim() && `Email: ${form.email.trim()}`,
      form.phone.trim() && `Phone: ${form.phone.trim()}`,
      form.date && `Event date: ${form.date}`,
      form.location.trim() && `Location: ${form.location.trim()}`,
      "",
      form.message.trim(),
    ]
      .filter((line) => line !== false && line !== undefined && line !== null && line !== "")
      .join("\n");

  const text = enquiryText();
  const { contact } = siteConfig;
  const whatsappHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
    : "";
  const mailHref = contact.email
    ? `mailto:${contact.email}?subject=${encodeURIComponent(`${intentLabel} — Feelora`)}&body=${encodeURIComponent(text)}`
    : "";

  const channels = configuredChannels();

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!form.email.trim() && !form.phone.trim()) {
      next.contact = "Add an email or a phone number so we can reply.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "That email address looks incomplete.";
    }
    if (!form.service) next.service = "Choose the service you're asking about.";
    if (!form.message.trim()) next.message = "A line or two about the event helps us reply well.";
    return next;
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 5000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (whatsappHref) {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      return;
    }
    if (mailHref) {
      window.location.href = mailHref;
      return;
    }
    await copyEnquiry();
  };

  const primaryLabel = whatsappHref
    ? "Continue in WhatsApp"
    : mailHref
      ? "Open email draft"
      : "Copy enquiry";

  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-20 pt-14 md:px-8 md:pt-20 lg:px-12">
      <p className="eyebrow">Contact Us</p>
      <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] tracking-[-0.02em]">
        Tell us what you're <span className="italic">planning.</span>
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/70">
        One form for bookings and quotes. The more you tell us about the date, the place and the
        people, the more useful our first reply will be.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-10">
        <form onSubmit={handleSubmit} noValidate className="md:col-span-7">
          <div>
            <span className="eyebrow block">Enquiry type</span>
            <div role="radiogroup" aria-label="Enquiry type" className="mt-2 flex border border-border">
              {[
                ["quote", "Quote request"],
                ["booking", "Booking enquiry"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={enquiry === value}
                  onClick={() => setEnquiry(value)}
                  className={`flex-1 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    enquiry === value
                      ? "bg-foreground text-background"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Field id="name" label="Your name" error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                placeholder="First and last name"
                className={inputClass}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            </Field>

            <Field id="service" label="Event type" error={errors.service}>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={update("service")}
                className={`${inputClass} appearance-none`}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
              >
                <option value="">Choose a service</option>
                {serviceOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="email" label="Email" error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                className={inputClass}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
            </Field>

            <Field id="phone" label="Phone" error={errors.contact}>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="With country code"
                className={inputClass}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? "phone-error" : undefined}
              />
            </Field>

            <Field id="date" label="Event date" hint="If you have one yet">
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={update("date")}
                className={inputClass}
              />
            </Field>

            <Field id="location" label="Location">
              <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={update("location")}
                placeholder="City, venue or 'not decided'"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="mt-6">
            <Field id="message" label="A short message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="What's the occasion, who's coming, and what matters most to you?"
                className={`${inputClass} resize-none`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
            </Field>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              className="bg-foreground px-7 py-4 font-mono text-[10px] uppercase tracking-[0.24em] text-background transition-colors hover:bg-primary"
            >
              {primaryLabel}
            </button>
            {(whatsappHref || mailHref) && (
              <button
                type="button"
                onClick={copyEnquiry}
                className="link-underline font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/70"
              >
                Copy enquiry
              </button>
            )}
          </div>

          {copied && (
            <p
              role="status"
              className="mt-5 flex items-center gap-2 border border-border px-4 py-3 text-[12px] text-foreground/75"
            >
              <Check className="h-4 w-4 text-primary" aria-hidden="true" />
              Enquiry copied — paste it into your email or WhatsApp.
            </p>
          )}

          <p className="mt-6 max-w-lg font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
            This site doesn't send anything itself. Your enquiry opens in WhatsApp or your email
            app, or copies to your clipboard.
          </p>
        </form>

        <aside className="md:col-span-4 md:col-start-9">
          <p className="eyebrow">What happens next</p>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/70">
            <li className="flex gap-3">
              <span className="font-mono text-[10px] text-primary">01</span>
              <span>We read the enquiry and check the date against the studio diary.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-[10px] text-primary">02</span>
              <span>We reply with a few questions — coverage, timings, locations.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-[10px] text-primary">03</span>
              <span>
                You get a quote built around that, with prices and availability confirmed in the
                reply.
              </span>
            </li>
          </ol>

          {channels.length > 0 && (
            <div className="mt-8 border-t border-border pt-5">
              <p className="eyebrow">Direct</p>
              <ul className="mt-3 space-y-2 text-sm text-foreground/75">
                {channels.map((channel) => (
                  <li key={channel.key}>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="link-underline"
                    >
                      {channel.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 border-t border-border pt-5">
            <p className="eyebrow">Prefer to look first?</p>
            <FilmLink
              to="/gallery"
              className="link-underline mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-primary"
            >
              Our Gallery
            </FilmLink>
          </div>
        </aside>
      </div>
    </section>
  );
}