import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  Play,
  RotateCcw,
} from "lucide-react";

import { galleryImages } from "@/lib/galleryData";

// ============================================
// VIDEO COLLECTION
// ============================================

const videos = [
  {
    id: 1,
    title: "Pehli Kiran",
    poster: "sea-golden-hour",
    video: "/videos/pehli-kiran.mp4",

    eyebrow: "The beginning",

    description:
      "Before the celebrations begin, there are quiet moments that belong only to two people. A gentle smile, a familiar glance, and the warmth of a new beginning.",

    quote: "Some stories begin in silence.",
  },

  {
    id: 2,
    title: "Mehfil",
    poster: "bride-mirror",
    video: "/videos/mehfil.mp4",

    eyebrow: "The celebration",

    description:
      "The laughter behind closed doors, the anticipation in her eyes, and the people who make the day unforgettable. A celebration of everything that brought them here.",

    quote: "Happiness lives in the little things.",
  },

  {
    id: 3,
    title: "Neel",
    poster: "rooftop-dusk",
    video: "/videos/neel.mp4",

    eyebrow: "The togetherness",

    description:
      "As the daylight fades and the city begins to glow, two people find a moment away from the crowd. A little time to take it all in, together.",

    quote: "And suddenly, the world stood still.",
  },

  {
    id: 4,
    title: "Genda",
    poster: "shower-decor",
    video: "/videos/genda.mp4",

    eyebrow: "The little joys",

    description:
      "Surrounded by flowers, familiar faces and heartfelt wishes, a family prepares to welcome its newest little member into a world already filled with love.",

    quote: "Love grows in the smallest moments.",
  },

  {
    id: 5,
    title: "Saanjh",
    poster: "saree-doorway",
    video: "/videos/saanjh.mp4",

    eyebrow: "The memories",

    description:
      "An evening filled with tradition, tenderness and the people who matter most. These are the moments we return to, long after the celebrations have ended.",

    quote: "Some evenings stay with us forever.",
  },
];
// ============================================
// GET EXISTING GALLERY POSTERS
// ============================================

function getPoster(id) {
  return (
    galleryImages.find(
      (image) => image.id === id
    )?.src || "/images/unavailable.svg"
  );
}

// ============================================
// FORMAT NUMBERS
// ============================================

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

// ============================================
// PHOTOGRAPHY STICKERS
// ============================================

// ============================================
// PHOTOGRAPHY DECORATIVE STICKERS
// ============================================

function VideoStickers() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-0
        overflow-hidden
        select-none
      "
    >
      {/* =====================================
          TOP LEFT — EXISTING PHOTOGRAPHER
      ===================================== */}

      <div
        className="
          absolute
          left-0
          top-0
          aspect-[720/974]
          w-[60px]
          rotate-180
          sm:w-[90px]
          md:w-[115px]
          lg:w-[145px]
          xl:w-[180px]
          2xl:w-[225px]
          min-[1800px]:w-[260px]
        "
        style={{
          backgroundImage:
            "url('/images/music-stickers.png')",

          backgroundSize: "213.333% auto",

          backgroundPosition: "3.186% 70%",

          backgroundRepeat: "no-repeat",
        }}
      />

      {/* =====================================
          BOTTOM RIGHT — PHOTOGRAPHY SETUP
      ===================================== */}

      <div
        className="
          absolute
          bottom-0
          right-0
          flex
          items-end
          justify-end
          gap-0
        "
      >
        {/* ===================================
            KNEELING CAMERAMAN
            FACING TOWARDS LEFT
        =================================== */}

        <div
          className="
            relative
            z-10
            hidden
            shrink-0
            self-end

            sm:block
            sm:w-[62px]

            md:w-[85px]

            lg:w-[105px]

            xl:w-[135px]

            2xl:w-[165px]

            min-[1800px]:w-[195px]

            min-[2000px]:w-[220px]
          "
          style={{
            marginRight: "-3%",
          }}
        >
          <img
            src="/images/cameraman.png"
            alt=""
            draggable="false"
            loading="lazy"
            className="
              block
              h-auto
              w-full
              select-none
              object-contain
              object-bottom
              mix-blend-multiply
            "
            style={{
              filter: "brightness(0)",
              transformOrigin: "bottom center",
            }}
          />
        </div>

        {/* ===================================
            STUDIO LIGHT
        =================================== */}

        <div
          className="
            relative
            z-0
            aspect-[3/4]
            shrink-0

            w-[65px]

            sm:w-[100px]

            md:w-[135px]

            lg:w-[165px]

            xl:w-[205px]

            2xl:w-[250px]

            min-[1800px]:w-[290px]

            min-[2000px]:w-[330px]
          "
          style={{
            backgroundImage:
              "url('/images/music-stickers.png')",

            backgroundSize: "200% auto",

            backgroundPosition: "right top",

            backgroundRepeat: "no-repeat",

            transform: "translateY(1.5%)",
          }}
        />
      </div>
    </div>
  );
}

// ============================================
// ACTIVE VIDEO PLAYER
// ============================================

function ActiveVideo({ item }) {
  const videoRef = useRef(null);

  const [started, setStarted] = useState(false);

  const [loading, setLoading] = useState(false);

  const [failed, setFailed] = useState(false);

  const poster = getPoster(item.poster);

  // ==========================================
  // CLEAN UP VIDEO WHEN CARD CHANGES
  // ==========================================

  useEffect(() => {
    if (!started) return;

    const video = videoRef.current;

    return () => {
      if (video) {
        video.pause();
      }
    };
  }, [started]);

  // ==========================================
  // PLAY VIDEO
  // ==========================================

  const handlePlay = () => {
    setFailed(false);
    setLoading(true);
    setStarted(true);
  };

  // ==========================================
  // VIDEO ERROR
  // ==========================================

  const handleError = () => {
    setLoading(false);
    setStarted(false);
    setFailed(true);
  };

  return (
    <>
      {/* =====================================
          POSTER IMAGE
      ===================================== */}

      <img
        src={poster}
        alt={item.title}
        draggable="false"
        className="
          absolute
          inset-0
          h-full
          w-full
          select-none
          object-cover
          object-center
        "
      />

      {/* =====================================
          CINEMATIC OVERLAY
      ===================================== */}

      {!started && (
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-black/35
            via-black/5
            to-black/15
          "
        />
      )}

      {/* =====================================
          PLAY BUTTON
      ===================================== */}

      {!started && !failed && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${item.title}`}
          className="
            group
            absolute
            inset-0
            z-10
            flex
            cursor-pointer
            items-center
            justify-center
            outline-none
            focus-visible:ring-2
            focus-visible:ring-inset
            focus-visible:ring-white
          "
        >
          {/* Outer animated ring */}

          <span
            aria-hidden="true"
            className="
              absolute
              h-16
              w-16
              rounded-full
              border
              border-white/30
              transition-all
              duration-500
              group-hover:scale-110
              group-hover:border-white/60
              md:h-24
              md:w-24
              lg:h-28
              lg:w-28
            "
          />

          {/* Main play button */}

          <span
            className="
              relative
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-white/70
              bg-white/20
              text-white
              shadow-lg
              backdrop-blur-md
              transition-all
              duration-500
              group-hover:scale-105
              group-hover:bg-white
              group-hover:text-black
              md:h-[72px]
              md:w-[72px]
              lg:h-[84px]
              lg:w-[84px]
            "
          >
            <Play
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                ml-1
                h-5
                w-5
                fill-current
                md:h-7
                md:w-7
                lg:h-8
                lg:w-8
              "
            />
          </span>
        </button>
      )}

      {/* =====================================
          VIDEO ELEMENT
      ===================================== */}

      {started && (
        <video
          ref={videoRef}
          src={item.video}
          poster={poster}
          aria-label={item.title}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onPlaying={() => setLoading(false)}
          onWaiting={() => setLoading(true)}
          onCanPlay={() => setLoading(false)}
          onError={handleError}
          onEnded={() => {
            setStarted(false);
            setLoading(false);
          }}
          className="
            absolute
            inset-0
            z-20
            h-full
            w-full
            bg-black
            object-contain
          "
        />
      )}

      {/* =====================================
          LOADING INDICATOR
      ===================================== */}

      {loading && started && (
        <div
          role="status"
          aria-label="Loading video"
          className="
            pointer-events-none
            absolute
            inset-0
            z-30
            flex
            items-center
            justify-center
          "
        >
          <div
            className="
              h-10
              w-10
              animate-spin
              rounded-full
              border-2
              border-white/30
              border-t-white
            "
          />
        </div>
      )}

      {/* =====================================
          VIDEO FALLBACK
      ===================================== */}

      {failed && (
        <div
          className="
            absolute
            inset-0
            z-30
            flex
            flex-col
            items-center
            justify-center
            gap-3
            bg-black/55
            px-5
            text-center
            text-white
          "
        >
          <p
            role="status"
            className="
              font-heading
              text-xl
              md:text-3xl
            "
          >
            Film unavailable
          </p>

          <button
            type="button"
            onClick={handlePlay}
            className="
              flex
              items-center
              gap-2
              rounded-full
              border
              border-white/50
              px-4
              py-2
              text-xs
              transition-colors
              hover:bg-white
              hover:text-black
            "
          >
            <RotateCcw className="h-4 w-4" />

            Try again
          </button>
        </div>
      )}
    </>
  );
}

// ============================================
// SINGLE VIDEO CARD
// ============================================

function VideoCard({
  item,
  position,
  onSelect,
}) {
  const distance = Math.abs(position);

  const isActive = position === 0;

  // ==========================================
  // CARD POSITION AND DEPTH
  // ==========================================

  const scale =
    distance === 0
      ? 1
      : distance === 1
        ? 0.9
        : 0.8;

  const rotation =
    position === 0
      ? 0
      : position * -2.5;

  const zIndex = 30 - distance * 10;

  return (
    <div
      className="
        absolute
        inset-0
        overflow-hidden
        rounded-[12px]
        border
        border-black/15
        bg-black
        transition-transform
        duration-[750ms]
        ease-[cubic-bezier(0.22,1,0.36,1)]
        will-change-transform
        motion-reduce:transition-none
        sm:rounded-[16px]
        md:rounded-[20px]
        lg:rounded-[24px]
      "
      style={{
        zIndex,

        transform: `
          translate3d(
            calc(${position} * var(--card-spread)),
            0,
            0
          )
          scale(${scale})
          rotate(${rotation}deg)
        `,

        boxShadow: isActive
          ? "0 28px 65px -25px rgba(0,0,0,0.42)"
          : "0 15px 35px -15px rgba(0,0,0,0.25)",
      }}
    >
      {/* =====================================
          ACTIVE CENTER VIDEO
      ===================================== */}

      {isActive ? (
        <ActiveVideo
          key={item.id}
          item={item}
        />
      ) : (
        <>
          {/* =================================
              SIDE CARD POSTER
          ================================= */}

          <img
            src={getPoster(item.poster)}
            alt=""
            loading="lazy"
            draggable="false"
            className="
              pointer-events-none
              absolute
              inset-0
              h-full
              w-full
              select-none
              object-cover
              object-center
            "
          />

          {/* =================================
              SIDE CARD DARKNESS
          ================================= */}

          <button
            type="button"
            tabIndex={-1}
            onClick={onSelect}
            aria-label={`Show ${item.title}`}
            className={`
              absolute
              inset-0
              h-full
              w-full
              cursor-pointer
              transition-colors
              duration-500
              hover:bg-black/10

              ${
                distance === 1
                  ? "bg-black/25"
                  : "bg-black/40"
              }
            `}
          />
        </>
      )}
    </div>
  );
}

// ============================================
// MAIN VIDEO CAROUSEL
// ============================================

export default function MusicPlayer() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const touchStart = useRef(null);

  const total = videos.length;

  const currentVideo = videos[activeIndex];

  // ==========================================
  // NEXT VIDEO
  // ==========================================

  const nextVideo = () => {
    setActiveIndex(
      (previous) => (previous + 1) % total
    );
  };

  // ==========================================
  // PREVIOUS VIDEO
  // ==========================================

  const previousVideo = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + total) % total
    );
  };

  // ==========================================
  // INFINITE CARD POSITIONS
  // ==========================================

  const getPosition = (index) => {
    let position = index - activeIndex;

    if (position > total / 2) {
      position -= total;
    }

    if (position < -total / 2) {
      position += total;
    }

    return position;
  };

  // ==========================================
  // MOBILE SWIPE SUPPORT
  // ==========================================

  const handleTouchStart = (event) => {
    if (event.target.tagName === "VIDEO") {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const differenceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const differenceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    touchStart.current = null;

    if (
      Math.abs(differenceX) < 50 ||
      Math.abs(differenceY) >
        Math.abs(differenceX)
    ) {
      return;
    }

    if (differenceX > 0) {
      nextVideo();
    } else {
      previousVideo();
    }
  };

  // ==========================================
  // KEYBOARD NAVIGATION
  // ==========================================

  const handleKeyDown = (event) => {
    if (event.target.tagName === "VIDEO") {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextVideo();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousVideo();
    }
  };

  return (
    <section
      aria-labelledby="video-showcase-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-white
        text-[#171717]
      "
    >
      {/* =====================================
          DECORATIVE STICKERS
      ===================================== */}

      <VideoStickers />

      {/* =====================================
          CONTENT CONTAINER
      ===================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[2000px]
          py-12
          sm:py-16
          md:py-20
          lg:py-24
          xl:py-28
        "
      >
        {/* ===================================
            CENTERED MAIN HEADING
        =================================== */}

        <div
          className="
            mx-auto
            flex
            w-[74%]
            flex-col
            items-center
            text-center
          "
        >
          <h2
            id="video-showcase-heading"
            className="
              font-heading
              text-[clamp(1.9rem,5vw,5.5rem)]
              font-normal
              leading-[1.03]
              tracking-[-0.035em]
              text-[#171717]
            "
          >
            Every love story

            <br />

            deserves its own{" "}

            <span
              className="
                font-heading
                italic
                text-[#842e3b]
              "
            >
              melody.
            </span>
          </h2>

          {/* Decorative divider */}

          <div
            aria-hidden="true"
            className="
              mt-5
              flex
              items-center
              justify-center
              gap-3
              md:mt-7
            "
          >
            <span
              className="
                h-px
                w-10
                bg-black/20
                md:w-16
              "
            />

            <span
              className="
                h-[6px]
                w-[6px]
                rotate-45
                bg-[#842e3b]
              "
            />

            <span
              className="
                h-px
                w-10
                bg-black/20
                md:w-16
              "
            />
          </div>
        </div>

        {/* ===================================
            WIDE VIDEO CARD COLLAGE
        =================================== */}

        <div
          className="
            relative
            mx-auto
            mt-10
            flex
            w-full
            items-center
            justify-center
            sm:mt-12
            md:mt-16
            lg:mt-20
          "
        >
          {/* =================================
              MAIN 16:9 VIDEO FRAME
          ================================= */}

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="
              relative
              aspect-video
              w-[72%]
              max-w-[950px]
              [--card-spread:13%]
              sm:w-[65%]
              sm:[--card-spread:16%]
              md:w-[58%]
              md:[--card-spread:19%]
              lg:w-[52%]
              lg:[--card-spread:21%]
              xl:w-[50%]
              xl:[--card-spread:23%]
              2xl:w-[48%]
              2xl:[--card-spread:25%]
            "
          >
            {videos.map((item, index) => (
              <VideoCard
                key={item.id}
                item={item}
                position={getPosition(index)}
                onSelect={() => {
                  setActiveIndex(index);
                }}
              />
            ))}
          </div>
        </div>

        {/* ============================================
    DYNAMIC CINEMATIC DESCRIPTION
============================================ */}

<div
  className="
    relative
    z-20
    mx-auto
    w-full
    px-6
    sm:px-10
    md:px-14
    lg:px-16
    xl:px-20
    2xl:px-24
  "
>
  <div
    key={currentVideo.id}
    className="
      mx-auto
      mt-10
      max-w-[420px]
      text-center

      lg:absolute
      lg:left-[5%]
      lg:top-10
      lg:mt-0
      lg:w-[27%]
      lg:text-left

      xl:top-12
      2xl:top-14

      motion-safe:animate-in
      motion-safe:fade-in
      motion-safe:slide-in-from-bottom-4
      motion-safe:duration-700
    "
  >
    {/* ========================================
        SMALL EDITORIAL LABEL
    ======================================== */}

    <div
      className="
        flex
        items-center
        justify-center
        gap-3
        lg:justify-start
      "
    >
      <span
        className="
          h-px
          w-9
          bg-[#842e3b]
        "
      />

      <span
        className="
          font-mono
          text-[9px]
          uppercase
          tracking-[0.28em]
          text-[#842e3b]
          md:text-[10px]
        "
      >
        {currentVideo.eyebrow}
      </span>
    </div>

    {/* ========================================
        DESCRIPTION
    ======================================== */}

    <p
      className="
        mt-5
        text-[14px]
        font-normal
        leading-[1.85]
        tracking-[0.015em]
        text-[#171717]/70

        md:text-[15px]
        2xl:text-[16px]
      "
    >
      {currentVideo.description}
    </p>

    {/* ========================================
        SIGNATURE QUOTE
    ======================================== */}

    <div
      className="
        mt-5
        flex
        items-center
        justify-center
        gap-4
        lg:justify-start
      "
    >
      <span
        className="
          hidden
          h-9
          w-px
          shrink-0
          bg-[#842e3b]/50
          lg:block
        "
      />

      <p
        className="
          font-heading
          text-[clamp(1.4rem,1.8vw,2rem)]
          italic
          leading-[1.15]
          tracking-[-0.02em]
          text-[#842e3b]
        "
      >
        “{currentVideo.quote}”
      </p>
    </div>
  </div>
</div>

        {/* ===================================
            MODERN VIDEO NAVIGATION
        =================================== */}

        <div
          className="
            relative
            z-40
            mx-auto
            mt-9
            flex
            items-center
            justify-center
            gap-5
            sm:gap-7
            md:mt-12
            md:gap-10
            lg:mt-14
          "
        >
          {/* PREVIOUS BUTTON */}

          <button
            type="button"
            onClick={previousVideo}
            aria-label="Previous video"
            className="
              group
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-black/30
              bg-white
              text-black
              transition-all
              duration-300
              hover:border-black
              hover:bg-black
              hover:text-white
              active:scale-95
              md:h-14
              md:w-14
            "
          >
            <ArrowLeft
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                h-5
                w-5
                transition-transform
                duration-300
                group-hover:-translate-x-1
                md:h-6
                md:w-6
              "
            />
          </button>

          {/* =================================
              ACTIVE VIDEO TITLE
          ================================= */}

          <div
            aria-live="polite"
            aria-atomic="true"
            className="
              flex
              min-w-[100px]
              flex-col
              items-center
              justify-center
              text-center
              md:min-w-[160px]
            "
          >
            <h3
              key={currentVideo.id}
              className="
                font-heading
                text-[clamp(1.6rem,2.5vw,2.8rem)]
                font-normal
                leading-none
                tracking-[-0.025em]
                text-[#171717]
                motion-safe:animate-in
                motion-safe:fade-in
                motion-safe:slide-in-from-bottom-2
                motion-safe:duration-500
              "
            >
              {currentVideo.title}
            </h3>

            {/* VIDEO COUNTER */}

            <div
              className="
                mt-3
                flex
                items-center
                justify-center
                gap-3
                font-mono
                text-[10px]
                tracking-[0.18em]
              "
            >
              <span className="text-[#842e3b]">
                {formatNumber(activeIndex + 1)}
              </span>

              <span
                className="
                  h-px
                  w-7
                  bg-black/25
                "
              />

              <span className="text-black/45">
                {formatNumber(total)}
              </span>
            </div>
          </div>

          {/* NEXT BUTTON */}

          <button
            type="button"
            onClick={nextVideo}
            aria-label="Next video"
            className="
              group
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-black/30
              bg-white
              text-black
              transition-all
              duration-300
              hover:border-black
              hover:bg-black
              hover:text-white
              active:scale-95
              md:h-14
              md:w-14
            "
          >
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                h-5
                w-5
                transition-transform
                duration-300
                group-hover:translate-x-1
                md:h-6
                md:w-6
              "
            />
          </button>
        </div>

        {/* ===================================
            VIDEO PAGINATION
        =================================== */}

        <div
          className="
            relative
            z-40
            mt-6
            flex
            items-center
            justify-center
            gap-2
            md:mt-8
          "
        >
          {videos.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(index);
              }}
              aria-label={`Show ${item.title}`}
              aria-current={
                activeIndex === index
                  ? "true"
                  : undefined
              }
              className="
                flex
                h-7
                min-w-5
                items-center
                justify-center
              "
            >
              <span
                className={`
                  block
                  h-[5px]
                  rounded-full
                  transition-all
                  duration-500

                  ${
                    activeIndex === index
                      ? "w-9 bg-black"
                      : "w-[6px] bg-black/25 hover:bg-black/60"
                  }
                `}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}