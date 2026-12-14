// One place for the studio's identity and contact channels.
// Fill a channel in and it appears in the contact tray, the footer and the
// contact form. Leave it empty and it stays hidden from the public site.

export const siteConfig = {
  name: "Feelora Films and Photography",
  wordmark: "Feelora",
  wordmarkSub: "Films and Photography",
  tagline: "Some moments deserve a second look.",

  studio: {
    description:
      "An independent studio for weddings, pre-wedding portraits and family celebrations. A small crew per event, shooting on location wherever the work is.",
    travel: "The crew travels wherever the work is.",
  },

  // Draft profile — replace every field below with the founder's own words,
  // role and portrait before publishing.
  founder: {
    isDraft: true,
    name: "Founder name",
    role: "Founder and lead photographer",
    biography:
      "Draft note, to be replaced. I started Feelora because the photographs I kept coming back to were never the posed ones. A hand on a shoulder, a grandmother in a doorway, the minute before a ceremony. I wanted to work slowly enough to notice those, and to keep photographing the same families as they grew. This is where the founder's own note will sit.",
    portrait:
      "/images/e1bd8cc1d534f45e4fb270f1ddff163d_generated_image.png",
    portraitAlt:
      "A photographer photographed from behind in a dim studio, holding an old film camera — placeholder portrait, not the founder",
  },

  // Leave blank until the real channels exist. Values are used as given:
  // whatsapp is digits only (country code first), the rest are full URLs.
  contact: {
    whatsapp: "1234567890",
    phone: "1234567890",
    email: "studio@feelora.com",
    instagram: "insta",
    facebook: "facebook",
    youtube: "YT",
  },
};

export function configuredChannels() {
  const { contact } = siteConfig;
  return [
    contact.whatsapp && {
      key: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`,
    },
    contact.instagram && { key: "instagram", label: "Instagram", href: contact.instagram },
    contact.facebook && { key: "facebook", label: "Facebook", href: contact.facebook },
    contact.youtube && { key: "youtube", label: "YouTube", href: contact.youtube },
    contact.phone && { key: "phone", label: "Phone", href: `tel:${contact.phone.replace(/\s/g, "")}` },
    contact.email && { key: "email", label: "Email", href: `mailto:${contact.email}` },
  ].filter(Boolean);
}