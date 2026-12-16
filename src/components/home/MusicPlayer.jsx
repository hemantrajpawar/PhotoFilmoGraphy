import { useEffect, useRef, useState } from "react";

import { ArrowLeft, ArrowRight, Play, RotateCcw } from "lucide-react";

import { galleryImages } from "@/lib/galleryData";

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

function getPoster(id) {
  return galleryImages.find((image) => image.id === id)?.src || "/images/unavailable.svg";
}

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function VideoStickers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none opacity-50 [filter:invert(1)_sepia(.55)_saturate(1.25)]"
    >
      <div
        className="absolute left-0 top-0 aspect-[720/974] w-[clamp(3rem,10vw,11rem)] rotate-180"
        style={{
          backgroundImage: "url('/images/music-stickers.png')",

          backgroundSize: "213.333% auto",

          backgroundPosition: "3.186% 70%",

          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="absolute bottom-0 right-[4.75rem] md:right-[6rem] flex items-end justify-end gap-0">
        <div
          className="relative z-10 hidden shrink-0 self-end sm:block w-[8vw] max-w-[8rem]"
          style={{
            marginRight: "-3%",
          }}
        >
          <img
            src="/images/cameraman.png"
            alt=""
            draggable="false"
            loading="lazy"
            className="block h-auto w-full select-none object-contain object-bottom mix-blend-multiply"
            style={{
              filter: "brightness(0)",
              transformOrigin: "bottom center",
            }}
          />
        </div>

        <div
          className="relative z-0 aspect-[3/4] shrink-0 w-[clamp(3rem,11vw,10.5rem)]"
          style={{
            backgroundImage: "url('/images/music-stickers.png')",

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

function ActiveVideo({ item }) {
  const videoRef = useRef(null);

  const [started, setStarted] = useState(false);

  const [loading, setLoading] = useState(false);

  const [failed, setFailed] = useState(false);

  const poster = getPoster(item.poster);

  useEffect(() => {
    if (!started) return;

    const video = videoRef.current;

    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.fullscreenElement) video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [started]);

  const handlePlay = () => {
    setFailed(false);
    setLoading(true);
    setStarted(true);
  };

  const handleError = () => {
    setLoading(false);
    setStarted(false);
    setFailed(true);
  };

  return (
    <>
      <img
        src={poster}
        alt={item.title}
        draggable="false"
        className="absolute inset-0 h-full w-full select-none object-cover object-center"
      />

      {!started && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-black/15" />
      )}

      {!started && !failed && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${item.title}`}
          className="group absolute inset-0 z-10 flex cursor-pointer items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          {/* Outer animated ring */}

          <span
            aria-hidden="true"
            className="absolute h-16 w-16 rounded-full border border-primary/60 transition-all duration-500 group-hover:scale-110 group-hover:border-white/60 md:h-24 md:w-24"
          />

          {/* Main play button */}

          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/80 bg-black/40 text-white shadow-lg backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground md:h-[72px] md:w-[72px]">
            <Play
              aria-hidden="true"
              strokeWidth={1.5}
              className="ml-1 h-5 w-5 fill-current md:h-7 md:w-7 lg:h-8 lg:w-8"
            />
          </span>
        </button>
      )}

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
          className="absolute inset-0 z-20 h-full w-full bg-black object-contain"
        />
      )}

      {loading && started && (
        <div
          role="status"
          aria-label="Loading video"
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
        >
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/60 border-t-white" />
        </div>
      )}

      {failed && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-black/55 px-5 text-center text-white">
          <p role="status" className="font-heading text-xl md:text-3xl">
            Film unavailable
          </p>

          <button
            type="button"
            onClick={handlePlay}
            className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-xs transition-colors hover:bg-white hover:text-black"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
        </div>
      )}
    </>
  );
}

function VideoCard({ item, position, onSelect }) {
  const distance = Math.abs(position);

  const isActive = position === 0;

  const scale = distance === 0 ? 1 : distance === 1 ? 0.9 : 0.8;

  const rotation = position === 0 ? 0 : position * -2.5;

  const zIndex = 30 - distance * 10;

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[12px] border border-primary/40 bg-black transition-transform duration-700 ease-out will-change-transform motion-reduce:transition-none sm:rounded-[16px] md:rounded-[20px] lg:rounded-[24px]"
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
      {isActive ? (
        <ActiveVideo key={item.id} item={item} />
      ) : (
        <>
          <img
            src={getPoster(item.poster)}
            alt=""
            loading="lazy"
            draggable="false"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
          />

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

              ${distance === 1 ? "bg-black/25" : "bg-black/40"}
            `}
          />
        </>
      )}
    </div>
  );
}

export default function MusicPlayer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef(null);

  const total = videos.length;

  const currentVideo = videos[activeIndex];

  const nextVideo = () => {
    setActiveIndex((previous) => (previous + 1) % total);
  };

  const previousVideo = () => {
    setActiveIndex((previous) => (previous - 1 + total) % total);
  };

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

    const differenceX = touchStart.current.x - event.changedTouches[0].clientX;

    const differenceY = touchStart.current.y - event.changedTouches[0].clientY;

    touchStart.current = null;

    if (Math.abs(differenceX) < 50 || Math.abs(differenceY) > Math.abs(differenceX)) {
      return;
    }

    if (differenceX > 0) {
      nextVideo();
    } else {
      previousVideo();
    }
  };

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
      className="scene relative isolate items-center gap-[2.3dvh] overflow-hidden py-[2dvh] text-center"
    >
      <VideoStickers />
      <div className="relative w-[75%]">
        <p className="eyebrow">Film previews</p>
        <h2 id="video-showcase-heading" className="headline mt-2 text-balance">
          Every love story deserves <em className="text-primary">its own film.</em>
        </h2>
      </div>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        className="relative aspect-video w-[74%] max-w-[clamp(16rem,calc(116dvh-26rem),82dvh)] [--card-spread:13%] sm:w-[61%] sm:[--card-spread:20%] lg:w-[52%] lg:[--card-spread:25%]"
      >
        {videos.map((item, index) => (
          <VideoCard
            key={item.id}
            item={item}
            position={getPosition(index)}
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </div>
      <div className="relative flex w-[88%] max-w-[37rem] flex-col items-center">
        <div className="flex w-full items-center justify-center gap-4">
          <button className="control" type="button" onClick={previousVideo} aria-label="Previous film">
            <ArrowLeft size={18} />
          </button>
          <div className="w-52" aria-live="polite" aria-atomic="true">
            <p className="eyebrow">
              {formatNumber(activeIndex + 1)} / {formatNumber(total)}
            </p>
            <h3 className="mt-1 font-heading text-4xl leading-none md:text-[2.8rem]">
              {currentVideo.title}
            </h3>
          </div>
          <button className="control" type="button" onClick={nextVideo} aria-label="Next film">
            <ArrowRight size={18} />
          </button>
        </div>
        <div
          key={currentVideo.id}
          className="mt-[1.6dvh] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
        >
          <p className="text-balance text-sm leading-relaxed text-foreground/75 md:text-[15px]">
            {currentVideo.description}
          </p>
          <p className="film-quote mt-2 font-heading text-2xl italic leading-tight text-primary">
            “{currentVideo.quote}”
          </p>
        </div>
        <div className="mt-1 flex">
          {videos.map((item, i) => (
            <button
              type="button"
              key={item.id}
              aria-label={item.title}
              aria-pressed={activeIndex === i}
              onClick={() => setActiveIndex(i)}
              className="flex h-9 min-w-7 items-center justify-center"
            >
              <span
                className={`h-1 rounded-full transition-all ${activeIndex === i ? "w-8 bg-primary" : "w-1.5 bg-foreground/45"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
