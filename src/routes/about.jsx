import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import ParallaxImage from "@/components/site/ParallaxImage";
import TiltFrame from "@/components/site/TiltFrame";
import { siteConfig } from "@/lib/siteConfig";

// Editing desk photograph
const STUDIO_IMAGE =
  "/images/847a5dfd48d3afdc50e8a229852981d5_generated_image.png";

// Studio approach
const APPROACH = [
  {
    title: "We photograph people, not poses.",
    body: "The frames that last are rarely the arranged ones. We keep the camera close, direct lightly, and leave room for the day to be itself.",
  },
  {
    title: "We plan before we shoot.",
    body: "Rooms, light, timings, who is coming and who might not make it — all of it gets discussed in advance, so the day runs without us interrupting it.",
  },
  {
    title: "We edit slowly, together.",
    body: "Stills and film are graded as one set. You see the work once it is finished, not in a hurry.",
  },
];

// Route configuration
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us — Feelora Films and Photography",
      },
      {
        name: "description",
        content:
          "Feelora is an independent studio for weddings, pre-wedding portraits and family celebrations, working on location with a small crew per event.",
      },
    ],
  }),

  component: AboutPage,
});

// Shared page styling
const wrap =
  "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

const copy =
  "text-base leading-7 text-foreground/75";

function AboutPage() {
  const { founder } = siteConfig;

  return (
    <>
      <div className={wrap}>

        {/* =========================================
            01 — ABOUT US INTRODUCTION
        ========================================= */}

        <section
          className="
            grid
            items-center
            gap-6
            py-12
            md:py-16
            lg:grid-cols-2
            lg:gap-16
          "
        >
          {/* Left side — Heading */}
          <div>
            <p className="eyebrow">
              About Us
            </p>

            <h1
              className="
                mt-4
                max-w-xl
                font-heading
                text-[clamp(2.6rem,5vw,4.8rem)]
                leading-[1.04]
                tracking-tight
              "
            >
              A studio built around the{" "}
              <em>second look.</em>
            </h1>
          </div>

          {/* Right side — Studio description */}
          <div
            className={`
              ${copy}
              max-w-2xl
              space-y-4
            `}
          >
            <p>
              Feelora is an independent photography and film
              studio for weddings, pre-wedding portraits and
              family celebrations. Our small crew pairs a
              photographer with a filmmaker, with extra hands
              for larger gatherings.
            </p>

            <p>
              We arrive early to see how the light falls in
              a family home, a borrowed hall or on a hillside.
              Then we follow the day, including the parts
              nobody planned.
            </p>

            <p>
              We travel. Tell us the date and place, and
              we’ll let you know if we’re a good fit.
            </p>
          </div>
        </section>

        {/* =========================================
            02 — CINEMATIC PARALLAX DESK IMAGE
        ========================================= */}

        {/* =========================================
    FULL-WIDTH CINEMATIC PARALLAX
========================================= */}

<figure
  className="
    relative
    w-full
    overflow-hidden
  "
>
  <ParallaxImage
    src={STUDIO_IMAGE}
    alt="Film camera and photography equipment on an editing desk"
    strength={1}
    className="
      h-[70svh]
      w-full
      md:h-[80svh]
      lg:h-[90svh]
    "
  />

  {/* Content over the photograph */}
  <figcaption
    className="
      pointer-events-none
      absolute
      inset-0
      z-10
      flex
      items-end
    "
  >
    <div
      className="
        mx-auto
        w-full
        max-w-[1440px]
        px-5
        pb-14
        md:px-10
        md:pb-20
        lg:px-16
        lg:pb-28
      "
    >
      {/* Small heading */}
      <div className="mb-6 flex items-center gap-4">
        <span
          className="
            h-px
            w-14
            bg-white/70
          "
        />

        <span
          className="
            font-mono
            text-[11px]
            uppercase
            tracking-[0.3em]
            text-white
          "
        >
          Behind the scenes
        </span>
      </div>

      {/* Main heading */}
      <h2
        className="
          max-w-4xl
          font-heading
          text-[clamp(2.8rem,6vw,6rem)]
          leading-[1.02]
          tracking-[-0.025em]
          text-white
        "
      >
        Where every story
        <br />
        <span className="italic">
          comes together.
        </span>
      </h2>
    </div>
  </figcaption>
</figure>

        {/* =========================================
            03 — OUR APPROACH
        ========================================= */}

        <section className="py-14 md:py-20">

          {/* Section heading */}
          <h2
            className="
              font-heading
              text-4xl
              md:text-5xl
            "
          >
            How we approach a shoot
          </h2>

          {/* Three-column layout */}
          <ol
            className="
              mt-8
              grid
              gap-8
              lg:grid-cols-3
            "
          >
            {APPROACH.map(({ title, body }, i) => (
              <li
                key={title}
                className="
                  border-t
                  border-border
                  pt-5
                "
              >
                {/* Step number */}
                <span className="eyebrow">
                  0{i + 1}
                </span>

                {/* Step heading */}
                <h3
                  className="
                    mb-3
                    mt-3
                    font-heading
                    text-2xl
                  "
                >
                  {title}
                </h3>

                {/* Step description */}
                <p className={copy}>
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* =========================================
          04 — FOUNDER SECTION
      ========================================= */}

      <section
        className="
          border-t
          border-border
          bg-secondary/50
        "
      >
        <div
          className={`
            ${wrap}
            grid
            items-center
            gap-8
            py-14
            md:grid-cols-[2fr_3fr]
            md:gap-16
            md:py-20
          `}
        >
          {/* Left side — Founder photograph */}
          <TiltFrame
            className="mx-auto w-full max-w-md"
            intensity={4}
          >
            <Image
              src={founder.portrait}
              alt={founder.portraitAlt}
              className="
                block
                aspect-[4/5]
                w-full
              "
              focalPointX={0.5}
              focalPointY={0.35}
            />
          </TiltFrame>

          {/* Right side — Founder information */}
          <div className="max-w-xl">

            <p className="eyebrow">
              The founder
            </p>

            {/* Founder name */}
            <h2
              className="
                mt-4
                font-heading
                text-4xl
                md:text-5xl
              "
            >
              {founder.name}
            </h2>

            {/* Founder designation */}
            <p
              className="
                mt-2
                text-sm
                text-primary
              "
            >
              {founder.role}
            </p>

            {/* Founder biography */}
            <p className={`mt-5 ${copy}`}>
              {founder.biography}
            </p>

            {/* Draft information */}
            {founder.isDraft && (
              <p
                className="
                  mt-5
                  border-l-2
                  border-primary
                  pl-4
                  text-sm
                  text-primary
                "
              >
                Draft profile. The name, role, biography
                and portrait are placeholders.
              </p>
            )}

            {/* Contact button */}
            <FilmLink
              to="whatsapp"
              search={{ intent: "quote" }}
              className="
                mt-7
                inline-block
                border
                border-primary
                px-5
                py-3
                text-sm
                text-primary
                hover:bg-primary
                hover:text-primary-foreground
              "
            >
              Talk to the studio
            </FilmLink>
          </div>
        </div>
      </section>
    </>
  );
}