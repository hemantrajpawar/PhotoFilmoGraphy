// Client words live here. Add real, approved testimonials and set
// `isPreview` to false. Until then the page shows an empty state and labels
// the samples below as preview content.

export const testimonials = [
  {
    id: "preview-1",
    quote:
      "We asked for the quiet bits and that is exactly what we got — my grandmother fixing my veil, my brother crying in the corridor. I had forgotten those happened until the photographs arrived.",
    clientName: "Client name",
    eventType: "Wedding, two-day coverage",
    image: "",
    isPreview: true,
  },
  {
    id: "preview-2",
    quote:
      "Neither of us likes being photographed. The session felt like a long walk with someone who happened to be carrying a camera, and the pictures still look like us.",
    clientName: "Client name",
    eventType: "Pre-wedding session",
    image: "",
    isPreview: true,
  },
  {
    id: "preview-3",
    quote:
      "They moved through the room without ever taking it over. The film of the speeches is the part of the day our family keeps sending to each other.",
    clientName: "Client name",
    eventType: "Baby shower",
    image: "",
    isPreview: true,
  },
];

export const approvedTestimonials = testimonials.filter((entry) => !entry.isPreview);
export const previewTestimonials = testimonials.filter((entry) => entry.isPreview);