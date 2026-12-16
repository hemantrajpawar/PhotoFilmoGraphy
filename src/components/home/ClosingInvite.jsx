import { useEffect, useRef, useState } from "react";

import { galleryImages } from "@/lib/galleryData";

const photographs = [
  {
    id: "sea-golden-hour",

    caption: "The beginning.",

    number: "01",

    rotation: "-14deg",

    position: "4%",

    top: "18%",

    delay: "0.25s",

    floatDelay: "0s",

    zIndex: 1,
  },

  {
    id: "ceremony-fire",

    caption: "The promise.",

    number: "02",

    rotation: "-3deg",

    position: "30%",

    top: "5%",

    delay: "0.65s",

    floatDelay: "-2s",

    zIndex: 3,
  },

  {
    id: "bride-mirror",

    caption: "The moment.",

    number: "03",

    rotation: "13deg",

    position: "56%",

    top: "17%",

    delay: "1.05s",

    floatDelay: "-4s",

    zIndex: 2,
  },
];

function getPhotograph(id) {
  return galleryImages.find((image) => image.id === id) || galleryImages[0];
}

function PolaroidPhoto({ photo, visible }) {
  const image = getPhotograph(photo.id);

  if (!image) return null;

  return (
    <div
      className={`
        feelora-photo-position
        absolute
        w-[40%]

        ${visible ? "feelora-photo-visible" : ""}
      `}
      style={{
        left: photo.position,

        top: photo.top,

        "--photo-rotation": photo.rotation,

        "--photo-delay": photo.delay,

        "--float-delay": photo.floatDelay,

        "--photo-layer": photo.zIndex,
      }}
    >
      <div className="feelora-photo-float">
        <figure className="feelora-photo-paper relative overflow-hidden rounded-[2px] bg-[#f7f3eb] p-[6px] pb-3 shadow-[0_20px_45px_rgba(0,0,0,0.55)] sm:p-2 sm:pb-4 md:p-[10px] md:pb-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#d9d3c8]">
            <img
              src={image.src}
              alt={image.alt || photo.caption}
              loading="lazy"
              draggable="false"
              className="feelora-developed-image absolute inset-0 h-full w-full select-none object-cover"
              style={{
                objectPosition: `${(image.focalPointX ?? 0.5) * 100}% ${
                  (image.focalPointY ?? 0.5) * 100
                }%`,
              }}
            />

            <div
              aria-hidden="true"
              className="feelora-develop-layer pointer-events-none absolute inset-0 z-10 bg-[#e9e3d6]"
            />

            <div
              aria-hidden="true"
              className="feelora-photo-reflection pointer-events-none absolute inset-0 z-20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_25px_rgba(0,0,0,0.15)]"
            />
          </div>

          <figcaption className="mt-3 flex items-center justify-center gap-2 px-1 text-center md:mt-4">
            <span className="font-heading text-[clamp(0.85rem,1.4vw,1.45rem)] italic leading-none tracking-[-0.01em] text-[#332b27]">
              {photo.caption}
            </span>
          </figcaption>

          <span
            aria-hidden="true"
            className="absolute bottom-1 right-2 hidden font-mono text-[7px] tracking-[0.15em] text-black/30 md:block"
          >
            {photo.number}
          </span>
        </figure>
      </div>
    </div>
  );
}

function FilmPerforations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/[0.06] py-3"
    >
      <div className="feelora-film-perforations flex w-max">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {Array.from({
              length: 100,
            }).map((_, index) => (
              <span
                key={index}
                className="mr-4 block h-[6px] w-[12px] shrink-0 rounded-[1px] bg-primary/25 md:mr-5 md:h-[7px] md:w-[15px]"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClosingInvite() {
  const sectionRef = useRef(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);

          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="closing-invite-heading"
      className={`
        scene feelora-closing-section
        relative
        isolate
        w-full
        overflow-hidden
        bg-background
        text-foreground

        ${visible ? "feelora-section-visible" : ""}
      `}
    >
      <style>
        {`

          .feelora-closing-section {
            position: relative;
          }

          @keyframes feeloraTextReveal {
            0% {
              opacity: 0;
              transform: translateY(45px);
              filter: blur(8px);
            }

            100% {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          .feelora-reveal-text {
            opacity: 0;
          }

          .feelora-section-visible
          .feelora-reveal-text {
            animation:
              feeloraTextReveal
              1s
              cubic-bezier(0.22, 1, 0.36, 1)
              both;

            animation-delay:
              var(--text-delay, 0s);
          }

          @keyframes feeloraPhotoArrival {
            0% {
              opacity: 0;

              transform:
                translate3d(0, 100px, 0)
                rotate(0deg)
                scale(0.72);
            }

            65% {
              opacity: 1;

              transform:
                translate3d(0, -10px, 0)
                rotate(var(--photo-rotation))
                scale(1.03);
            }

            100% {
              opacity: 1;

              transform:
                translate3d(0, 0, 0)
                rotate(var(--photo-rotation))
                scale(1);
            }
          }

          .feelora-photo-position {
            opacity: 0;

            z-index: var(--photo-layer);

            transform-origin: center center;
          }

          .feelora-photo-position:hover {
            z-index: 20;
          }

          .feelora-photo-visible {
            animation:
              feeloraPhotoArrival
              1.15s
              cubic-bezier(0.22, 1, 0.36, 1)
              both;

            animation-delay: var(--photo-delay);
          }

          @keyframes feeloraImageDevelop {
            0% {
              filter:
                grayscale(100%)
                brightness(1.7)
                contrast(0.5)
                blur(5px);

              transform: scale(1.12);
            }

            40% {
              filter:
                grayscale(75%)
                brightness(1.1)
                contrast(0.8)
                blur(2px);
            }

            100% {
              filter:
                grayscale(0%)
                brightness(1)
                contrast(1)
                blur(0);

              transform: scale(1);
            }
          }

          .feelora-photo-visible
          .feelora-developed-image {
            animation:
              feeloraImageDevelop
              2.8s
              ease-out
              both;

            animation-delay:
              calc(var(--photo-delay) + 0.3s);
          }

          @keyframes feeloraPaperDevelop {
            0% {
              opacity: 1;
            }

            35% {
              opacity: 0.6;
            }

            100% {
              opacity: 0;
            }
          }

          .feelora-photo-visible
          .feelora-develop-layer {
            animation:
              feeloraPaperDevelop
              2.5s
              ease-out
              both;

            animation-delay:
              calc(var(--photo-delay) + 0.3s);
          }

          @keyframes feeloraPhotoFloat {
            0%, 100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-9px);
            }
          }

          .feelora-photo-visible
          .feelora-photo-float {
            animation:
              feeloraPhotoFloat
              7s
              ease-in-out
              infinite;

            animation-delay:
              var(--float-delay);
          }

          .feelora-photo-paper {
            transition:
              transform 0.65s
              cubic-bezier(0.22, 1, 0.36, 1),

              box-shadow 0.65s ease;
          }

          @media (hover: hover) {
            .feelora-photo-position:hover
            .feelora-photo-paper {
              transform:
                translateY(-16px)
                rotate(
                  calc(-1 * var(--photo-rotation))
                )
                scale(1.09);

              box-shadow:
                0 35px 75px
                rgba(0, 0, 0, 0.7);
            }

            .feelora-photo-position:hover
            .feelora-photo-float {
              animation-play-state: paused;
            }
          }

          .feelora-photo-reflection {
            background:
              linear-gradient(
                115deg,
                transparent 30%,
                rgba(246,231,196,0.04) 42%,
                rgba(246,231,196,0.26) 50%,
                rgba(246,231,196,0.04) 58%,
                transparent 70%
              );

            transform: translateX(-150%);
          }

          @keyframes feeloraReflection {
            0%, 65% {
              transform: translateX(-150%);
            }

            90%, 100% {
              transform: translateX(150%);
            }
          }

          .feelora-photo-visible
          .feelora-photo-reflection {
            animation:
              feeloraReflection
              9s
              ease-in-out
              infinite;

            animation-delay:
              var(--photo-delay);
          }

          @keyframes feeloraCameraFlash {
            0% {
              opacity: 0;
              transform: scale(0.75);
            }

            20% {
              opacity: 0.42;
            }

            100% {
              opacity: 0;
              transform: scale(1.2);
            }
          }

          .feelora-camera-flash {
            opacity: 0;

            background:
              radial-gradient(
                ellipse at center,
                rgba(255, 244, 215, 0.85),
                transparent 68%
              );
          }

          .feelora-section-visible
          .feelora-camera-flash {
            animation:
              feeloraCameraFlash
              0.85s
              ease-out
              0.65s
              both;
          }

          @keyframes feeloraLineReveal {
            from {
              transform: scaleX(0);
            }

            to {
              transform: scaleX(1);
            }
          }

          .feelora-decorative-line {
            transform: scaleX(0);
            transform-origin: left;
          }

          .feelora-section-visible
          .feelora-decorative-line {
            animation:
              feeloraLineReveal
              1.2s
              cubic-bezier(0.22, 1, 0.36, 1)
              0.75s
              both;
          }

          @keyframes feeloraFilmMovement {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-50%);
            }
          }

          .feelora-film-perforations {
            animation:
              feeloraFilmMovement
              110s
              linear
              infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .feelora-closing-section *,
            .feelora-closing-section *::before,
            .feelora-closing-section *::after {
              animation: none !important;
              transition: none !important;
            }

            .feelora-photo-position {
              opacity: 1;

              transform:
                rotate(var(--photo-rotation));
            }

            .feelora-reveal-text {
              opacity: 1;
            }

            .feelora-develop-layer,
            .feelora-camera-flash,
            .feelora-photo-reflection {
              opacity: 0;
            }

            .feelora-decorative-line {
              transform: scaleX(1);
            }
          }
        `}
      </style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 78% 50%,
              rgba(207, 183, 134, 0.14),
              transparent 48%
            )
          `,
        }}
      />

      <div className="wrap relative grid items-center gap-[4dvh] lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 flex flex-col items-start lg:col-span-7">
          <div
            className="feelora-reveal-text flex items-center gap-3"
            style={{
              "--text-delay": "0.1s",
            }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-primary md:w-12" />

            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-primary md:text-[10px]">
              Tell us what you're planning
            </p>
          </div>

          <h2
            id="closing-invite-heading"
            className="mt-6 max-w-[850px] font-heading text-[clamp(2.6rem,4.6vw,5.5rem)] font-normal leading-[1.04] tracking-[-0.035em] text-foreground md:mt-8"
          >
            <span
              className="feelora-reveal-text block"
              style={{
                "--text-delay": "0.25s",
              }}
            >
              A date, a place,
            </span>

            <span
              className="feelora-reveal-text block"
              style={{
                "--text-delay": "0.4s",
              }}
            >
              and the people who
            </span>

            <span
              className="feelora-reveal-text block"
              style={{
                "--text-delay": "0.55s",
              }}
            >
              will be <span className="font-heading italic text-primary">in the room.</span>
            </span>
          </h2>

          <div aria-hidden="true" className="mt-5 flex items-center gap-3 md:mt-10">
            <span className="feelora-decorative-line h-px w-20 bg-white/25 md:w-28" />

            <span
              className="feelora-reveal-text h-[6px] w-[6px] bg-primary"
              style={{
                "--text-delay": "0.9s",
                rotate: "45deg",
              }}
            />

            <span className="feelora-decorative-line h-px w-8 bg-white/25" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[min(50dvh,620px)] pb-12 lg:col-span-5 lg:max-w-[620px] lg:pb-0">
          {/* Ambient light behind photographs */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[10%] rounded-full bg-primary/10 blur-[70px]"
          />

          <div className="relative mx-auto aspect-[1.35/1] w-[93%] sm:w-full">
            {/* Camera flash */}

            <div
              aria-hidden="true"
              className="feelora-camera-flash pointer-events-none absolute -inset-[15%] z-30"
            />

            {/* Photograph collection */}

            {photographs.map((photo) => (
              <PolaroidPhoto key={photo.id} photo={photo} visible={visible} />
            ))}
          </div>
        </div>
      </div>

      <FilmPerforations />
    </section>
  );
}
