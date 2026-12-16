import { createFileRoute } from "@tanstack/react-router";
import FilmLink from "@/components/site/FilmLink";
import { wedding } from "@/lib/servicesData";

// ============================================
// ROUTE CONFIGURATION
// ============================================

export const Route = createFileRoute("/wedding-events")({
  head: () => ({
    meta: [
      {
        title:
          "Wedding Events — Feelora Films and Photography",
      },
    ],
  }),

  component: WeddingEvents,
});

// ============================================
// WEDDING DAY MOMENTS
// ============================================

const moments = [
  [
    "Getting ready",
    "The last pin in a veil, a parent at the door and the first time you see each other.",
  ],
  [
    "The ceremony",
    "We follow your vows and traditions, keeping an eye on the people watching you.",
  ],
  [
    "The reception",
    "Family portraits before dinner, the speeches and the dance floor as the evening unfolds.",
  ],
];

// ============================================
// WEDDING EVENTS PAGE
// ============================================

function WeddingEvents() {
  return (
    <>
      {/* =========================================
          FULL PARALLAX WEDDING HERO
      ========================================= */}

      <section
        className="
          relative
          isolate
          flex
          min-h-[75svh]
          items-end
          bg-black
          text-white
          [clip-path:inset(0)]
        "
      >
        {/* Fixed background photograph */}
        <img
          src={wedding.image}
          alt={wedding.imageAlt}
          fetchPriority="high"
          className="
            pointer-events-none
            fixed
            inset-0
            h-[100dvh]
            w-full
            object-cover
            motion-reduce:absolute
            motion-reduce:h-full
          "
        />

        {/* Cinematic gradient and heading */}
        <div
          className="
            relative
            w-full
            bg-gradient-to-t
            from-black/85
            to-transparent
            pt-32
          "
        >
          <div
            className="
              mx-auto
              max-w-7xl
              px-6
              pb-12
              md:px-12
              md:pb-20
            "
          >
            <p
              className="
                font-mono
                text-xs
                uppercase
                tracking-widest
              "
            >
              Wedding day photography and film
            </p>

            <h1
              className="
                mt-3
                font-heading
                text-[clamp(3rem,8vw,7rem)]
                leading-none
              "
            >
              Wedding Events
            </h1>
          </div>
        </div>
      </section>

      {/* =========================================
          WEDDING DAY INFORMATION
      ========================================= */}

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          py-16
          md:px-12
        "
      >
        <h2
          className="
            font-heading
            text-4xl
            md:text-5xl
          "
        >
          Your wedding day
        </h2>

        <p
          className="
            mt-4
            max-w-2xl
            leading-7
          "
        >
          {wedding.occasion}
        </p>

        {/* =========================================
            WEDDING DAY SECTIONS
        ========================================= */}

        <ol
          className="
            my-12
            grid
            gap-8
            md:grid-cols-3
          "
        >
          {moments.map(([title, text], i) => (
            <li
              key={title}
              className="
                border-t
                border-border
                pt-5
              "
            >
              <span className="eyebrow">
                0{i + 1}
              </span>

              <h3
                className="
                  my-3
                  font-heading
                  text-3xl
                "
              >
                {title}
              </h3>

              <p
                className="
                  leading-7
                  text-foreground/80
                "
              >
                {text}
              </p>
            </li>
          ))}
        </ol>

        {/* =========================================
            WEDDING ENQUIRY
        ========================================= */}

        <div
          className="
            border-t
            border-border
            pt-10
          "
        >
          <h2
            className="
              font-heading
              text-4xl
            "
          >
            Tell us about your day
          </h2>

          <p
            className="
              my-5
              max-w-xl
              leading-7
            "
          >
            {wedding.enquiry}
          </p>

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-5
            "
          >
            {/* Get wedding quote */}
            <FilmLink
              to="whatsapp"
              search={{
                service: wedding.id,
                intent: "quote",
              }}
              className="
                bg-foreground
                px-6
                py-3
                text-background
                hover:bg-primary
              "
            >
              Get a wedding quote
            </FilmLink>

           
          </div>
        </div>
      </div>
    </>
  );
}