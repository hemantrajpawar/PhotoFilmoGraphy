import { useEffect, useRef } from "react";

import { Aperture } from "lucide-react";

import { galleryImages } from "@/lib/galleryData";

// ============================================
// PHOTOGRAPHY STRIP COLLECTION
// ============================================

const photoCollection = [
  {
    id: "sea-golden-hour",
    word: "Love.",
    rotation: "-5deg",
  },
  {
    id: "bride-mirror",
    word: "Forever.",
    rotation: "4deg",
  },
  {
    id: "ceremony-fire",
    word: "Together.",
    rotation: "-3deg",
  },
  {
    id: "rooftop-dusk",
    word: "Memories.",
    rotation: "5deg",
  },
  {
    id: "saree-doorway",
    word: "Moments.",
    rotation: "-4deg",
  },
  {
    id: "old-city-street",
    word: "Always.",
    rotation: "3deg",
  },
  {
    id: "family-sofa",
    word: "Family.",
    rotation: "-5deg",
  },
  {
    id: "rings",
    word: "Timeless.",
    rotation: "4deg",
  },
];

// ============================================
// GET GALLERY PHOTOGRAPH
// ============================================

function getPhoto(id) {
  return galleryImages.find(
    (image) => image.id === id
  );
}

// ============================================
// SINGLE PHOTOGRAPH AND TYPOGRAPHY
// ============================================

function MotionPhoto({ item, index }) {
  const image = getPhoto(item.id);

  if (!image) return null;

  return (
    <div
      className="
        flex
        shrink-0
        items-center
        gap-5
        pr-5
        md:gap-8
        md:pr-8
        lg:gap-10
        lg:pr-10
      "
    >
      {/* =====================================
          VINTAGE PHOTOGRAPH
      ===================================== */}

      <div
        className="
          relative
          h-[90px]
          w-[78px]
          shrink-0
          overflow-hidden
          rounded-[2px]
          border
          border-black/10
          bg-white
          p-[4px]
          pb-[10px]
          shadow-[0_5px_15px_rgba(0,0,0,0.15)]
          md:h-[120px]
          md:w-[105px]
          md:p-[5px]
          md:pb-[14px]
          lg:h-[150px]
          lg:w-[135px]
          lg:p-[6px]
          lg:pb-[18px]
        "
        style={{
          transform: `rotate(${item.rotation})`,
        }}
      >
        <img
          src={image.src}
          alt=""
          loading="lazy"
          draggable="false"
          className="
            h-full
            w-full
            select-none
            object-cover
            grayscale
          "
          style={{
            objectPosition: `${
              (image.focalPointX ?? 0.5) * 100
            }% ${
              (image.focalPointY ?? 0.5) * 100
            }%`,
          }}
        />

        {/* Photograph number */}

        <span
          className="
            absolute
            bottom-[2px]
            right-2
            hidden
            font-mono
            text-[7px]
            tracking-[0.15em]
            text-black/40
            lg:block
          "
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* =====================================
          EDITORIAL WORD
      ===================================== */}

      <div
        className="
          flex
          shrink-0
          items-center
          gap-4
          md:gap-6
        "
      >
        <span
          className={`
            whitespace-nowrap
            font-heading
            text-[clamp(1.8rem,3.3vw,4.5rem)]
            italic
            leading-none
            tracking-[-0.035em]

            ${
              index % 2 === 0
                ? "text-[#171717]"
                : "text-[#842e3b]"
            }
          `}
        >
          {item.word}
        </span>

        {/* Decorative camera aperture */}

        <Aperture
          strokeWidth={1.2}
          className="
            footer-motion-aperture
            h-5
            w-5
            shrink-0
            text-[#842e3b]/60
            md:h-7
            md:w-7
            lg:h-9
            lg:w-9
          "
        />
      </div>
    </div>
  );
}

// ============================================
// SCROLL CONTROLLED PHOTOGRAPHY STRIP
// ============================================

export default function FooterPhotoMotion() {
  const sectionRef = useRef(null);

  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const track = trackRef.current;

    if (!section || !track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frame = 0;

    let currentPosition = 0;

    let targetPosition = 0;

    // ========================================
    // SMOOTH HORIZONTAL MOVEMENT
    // ========================================

    const animate = () => {
      const distance =
        targetPosition - currentPosition;

      currentPosition += distance * 0.12;

      if (Math.abs(distance) < 0.1) {
        currentPosition = targetPosition;
      }

      track.style.transform = `
        translate3d(
          ${currentPosition}px,
          0,
          0
        )
      `;

      track.style.setProperty(
        "--aperture-rotation",
        `${currentPosition * -0.3}deg`
      );

      if (
        Math.abs(
          targetPosition - currentPosition
        ) > 0.1
      ) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    // ========================================
    // CALCULATE SCROLL POSITION
    // ========================================

    const updatePosition = () => {
      if (reducedMotion.matches) {
        if (frame) {
          cancelAnimationFrame(frame);
        }

        frame = 0;

        currentPosition = 0;

        targetPosition = 0;

        track.style.transform =
          "translate3d(0, 0, 0)";

        track.style.setProperty(
          "--aperture-rotation",
          "0deg"
        );

        return;
      }

      const rect =
        section.getBoundingClientRect();

      const windowHeight =
        window.innerHeight;

      const scrollDistance = Math.max(
        0,
        windowHeight - rect.top
      );

      const speed =
        window.innerWidth < 768 ? 0.65 : 1.15;

      const maximumMovement = Math.max(
        0,
        track.scrollWidth - section.clientWidth
      );

      targetPosition = -Math.min(
        scrollDistance * speed,
        maximumMovement
      );

      if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    };

    // ========================================
    // INITIAL POSITION
    // ========================================

    updatePosition();

    // ========================================
    // EVENT LISTENERS
    // ========================================

    window.addEventListener(
      "scroll",
      updatePosition,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updatePosition
    );

    reducedMotion.addEventListener(
      "change",
      updatePosition
    );

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      window.removeEventListener(
        "scroll",
        updatePosition
      );

      window.removeEventListener(
        "resize",
        updatePosition
      );

      reducedMotion.removeEventListener(
        "change",
        updatePosition
      );

      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-x-0
        top-0
        z-0
        h-[155px]
        w-full
        select-none
        overflow-hidden
        bg-[#f7f4ef]
        md:h-[210px]
        lg:h-[265px]
      "
    >
      {/* =====================================
          APERTURE SCROLL ROTATION
      ===================================== */}

      <style>
        {`
          .footer-motion-aperture {
            transform:
              rotate(
                var(--aperture-rotation, 0deg)
              );

            transform-origin: center;
          }
        `}
      </style>

      {/* =====================================
          MOVING PHOTOGRAPHY TRACK
      ===================================== */}

      <div
        ref={trackRef}
        className="
          absolute
          left-0
          top-4
          flex
          w-max
          items-center
          pl-4
          will-change-transform
          md:top-5
          lg:top-6
        "
      >
        {[0, 1, 2].map((group) => (
          <div
            key={group}
            className="
              flex
              shrink-0
              items-center
            "
          >
            {photoCollection.map(
              (item, index) => (
                <MotionPhoto
                  key={`${group}-${item.id}`}
                  item={item}
                  index={index}
                />
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}