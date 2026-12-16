import { siteConfig } from "./siteConfig";
import { allServices } from "./servicesData";

export function whatsappUrl({ intent, service } = {}) {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  const label = allServices.find((item) => item.id === service)?.label;
  const subject = label || "photography and filming";
  const message =
    intent === "booking"
      ? `Hi Feelora! I'd like to book ${subject}. Is my date available?`
      : intent === "quote"
        ? `Hi Feelora! Could I get a quote for ${subject}?`
        : "Hi Feelora! I'd like to know more about your services.";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
