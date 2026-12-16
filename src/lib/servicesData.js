const events = [
  {
    id: "wedding-events",
    label: "Wedding Events",
    menuNote: "Ceremony and reception",
    image: "/images/c3eefac9c87b50b293078d93bc47cf9d_generated_image.png",
    imageAlt:
      "Sample photograph: a couple seated under warm fairy lights at a reception while guests mingle — placeholder work",
    short: "Ceremony, reception and the hours in between, covered by a small crew.",
    occasion: "We cover the ceremony, the people who travelled for it and the quiet minutes in between.",
    discuss: [
      "Which events you want covered — mehndi, ceremony, reception",
      "Who matters most in the room, so we know who to watch",
      "Whether you want a film alongside the stills",
      "Venues and timings, including the parts that always run late",
    ],
    enquiry: "Send us your dates and venues so we can check availability and prepare a quote.",
  },
  {
    id: "pre-wedding",
    label: "Pre-Wedding",
    menuNote: "Portrait sessions",
    image: "/images/0bd1924a6a75b312eef2caf4f97b87a8_generated_image.png",
    imageAlt:
      "Sample photograph: a couple standing close on a stone step in an old city lane — placeholder work",
    short: "A slower portrait session somewhere that feels like the two of you.",
    occasion: "We spend a few hours somewhere you love, making portraits at your pace.",
    discuss: [
      "A familiar street, hillside or home",
      "Outfits and how much walking to plan for",
      "Whether the session feeds into a short film",
      "Time of day, so the light is on your side",
    ],
    enquiry: "Send a date and a location, or ask us for suggestions.",
  },
  {
    id: "baby-shower",
    label: "Baby Shower",
    menuNote: "Family celebrations",
    image: "/images/42f49d39deaf1bf2a8b1290643eb4edf_generated_image.png",
    imageAlt:
      "Sample photograph: a mother-to-be laughing as a garland is tied around her wrist in a sunlit room — placeholder work",
    short: "Rooms full of family, and the small rituals that happen around the cake.",
    occasion:
      "We photograph the rituals, the grandparents, the gifts and even the guests who stayed for twenty minutes.",
    discuss: [
      "The venue and rooms to cover",
      "Family groups to photograph together",
      "Filming the games and speeches",
      "How discreet you would like us to be",
    ],
    enquiry: "Send the date and venue, and roughly how many guests to expect.",
  },
];

export const outsourceService = {
  id: "outsource",
  label: "Photography & Film Support",
  menuNote: "For teams and planners",
  image: "/images/cea0db9d9e45cf9a31ea5da75f7fcddb_generated_image.png",
  imageAlt:
    "Sample photograph: a photographer crouched beside a tripod at a venue, guests blurred behind — placeholder work",
  short: "Photography and film support for planners, studios and production teams.",
  occasion:
    "Need an extra photographer or film crew? We join your team for the day and work to your brief.",
  discuss: [
    "The brief and the shot list you are working to",
    "Crew size, kit and second camera needs",
    "File handling, naming and delivery format",
    "Studio credit or uncredited support",
  ],
  enquiry: "Send the brief, dates and deliverables. We reply with availability and a crew plan.",
};

// Dedicated wedding service
export const wedding = events.find((service) => service.id === "wedding-events");

// Remaining studio services
export const studioServices = events.filter((service) => service.id !== "wedding-events");

// All services available for enquiries and booking
export const allServices = [...events, outsourceService];

export const serviceOptions = allServices.map((service) => ({
  id: service.id,
  label: service.label,
}));
