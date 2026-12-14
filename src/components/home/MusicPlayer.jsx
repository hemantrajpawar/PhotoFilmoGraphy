import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  ArrowUpRight,
} from "lucide-react";

import { galleryImages } from "@/lib/galleryData";
import FilmLink from "@/components/site/FilmLink";

// ============================================
// ORIGINAL MUSIC COLLECTION
// ============================================

const songs = [
  [
    "Pehli Kiran",
    "sea-golden-hour",
    "#aa5423",
    147,
    82,
    [0, 2, 4, 7, 9, 12, 14, 16],
    "0124 32 1235 4210",
  ],
  [
    "Mehfil",
    "bride-mirror",
    "#872338",
    131,
    104,
    [0, 2, 3, 5, 7, 9, 10, 12],
    "02452432 1247520",
  ],
  [
    "Neel",
    "rooftop-dusk",
    "#364978",
    165,
    72,
    [0, 2, 4, 6, 7, 9, 11, 12],
    "4567 654 324 210",
  ],
  [
    "Genda",
    "shower-decor",
    "#93600d",
    155,
    112,
    [0, 2, 4, 5, 7, 9, 10, 12],
    "04245421 2457642",
  ],
  [
    "Saanjh",
    "saree-doorway",
    "#36645e",
    139,
    88,
    [0, 3, 5, 7, 10, 12, 15, 17],
    "0321 235 643 210",
  ],
];

// ============================================
// FORMAT MUSIC DURATION
// ============================================

const time = (s) => {
  const seconds = Math.max(0, Math.floor(s));

  return (
    Math.floor(seconds / 60) +
    ":" +
    String(seconds % 60).padStart(2, "0")
  );
};

// ============================================
// ORIGINAL INSTRUMENTAL MUSIC ENGINE
// ============================================

function compose(
  ctx,
  [, , , root, bpm, scale, melody]
) {
  const rate = 24000;

  const beat = 60 / bpm;

  const buffer = ctx.createBuffer(
    1,
    Math.ceil(100 * beat * rate),
    rate
  );

  const data = buffer.getChannelData(0);

  // ==========================================
  // SITAR AND TABLA INSPIRED SOUND
  // ==========================================

  function note(start, hz, gain, drum = false) {
    const offset = Math.floor(start * rate);

    const length = Math.min(
      data.length - offset,
      drum ? 10000 : 50000
    );

    for (let n = 0; n < length; n++) {
      const t = n / rate;

      const p = 2 * Math.PI * hz * t;

      const wave = drum
        ? Math.sin(
            p + 3 * (1 - Math.exp(-35 * t))
          ) +
          0.45 *
            Math.sin(2.03 * p) *
            Math.exp(-16 * t)
        : Math.sin(
            p +
              0.9 *
                Math.exp(-4 * t) *
                Math.sin(3 * p)
          ) +
          0.35 * Math.sin(2.004 * p) +
          0.18 *
            Math.sin(5 * p) *
            Math.exp(-5 * t);

      data[offset + n] +=
        gain *
        wave *
        Math.min(1, t * 300) *
        Math.exp(-t * (drum ? 10 : 2.6));
    }
  }

  // ==========================================
  // GENERATE MUSIC COMPOSITION
  // ==========================================

  for (let b = 0; b < 96; b++) {
    // Background drone
    note(
      b * beat,
      root * [1, 1.5, 2, 1][b % 4],
      0.085
    );

    // Tabla-inspired rhythm
    if (b >= 8 && b < 88) {
      note(
        b * beat,
        b % 4 === 0 ? 100 : root * 2,
        0.17,
        true
      );

      if (b % 2) {
        note(
          (b + 0.5) * beat,
          b % 4 === 1 ? 115 : root * 2,
          0.12,
          true
        );
      }
    }

    // Lead melody
    for (let j = 0; j < 2; j++) {
      const k = (2 * b + j) % 16;

      const bar = Math.floor(b / 8);

      const d =
        melody[
          bar % 3 === 1 ? 15 - k : k
        ];

      if (
        !d ||
        d === " " ||
        (bar === 0 && j)
      ) {
        continue;
      }

      const degree =
        bar % 3 === 2 && k < 8
          ? Math.min(7, +d + 1)
          : +d;

      const hz =
        root *
        2 *
        2 ** (scale[degree] / 12);

      const at = (b + j * 0.5) * beat;

      note(at, hz, j ? 0.13 : 0.19);

      // Soft musical echo
      note(at + 0.75 * beat, hz, 0.035);
    }
  }

  // Closing note
  note(96 * beat, root * 2, 0.2);

  return buffer;
}

// ============================================
// PHOTOGRAPHY DECORATIVE STICKERS
// ============================================

// ============================================
// PHOTOGRAPHY DECORATIVE STICKERS
// ============================================

function MusicStickers() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-[2]
        overflow-hidden
        select-none
      "
    >
      {/* =====================================
          TOP LEFT — ROTATED PHOTOGRAPHER
      ===================================== */}

      <div
        className="
          absolute
          left-0
          top-0
          hidden
          aspect-[720/974]
          rotate-180
          lg:block
          lg:w-[110px]
          xl:w-[155px]
          2xl:w-[210px]
          min-[1750px]:w-[270px]
          min-[2000px]:w-[320px]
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
          BOTTOM RIGHT — STUDIO LIGHT
      ===================================== */}

      <div
        className="
          absolute
          bottom-0
          right-0
          hidden
          aspect-[3/4]
          lg:block
          lg:w-[125px]
          xl:w-[175px]
          2xl:w-[235px]
          min-[1750px]:w-[320px]
          min-[2000px]:w-[370px]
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
  );
}

// ============================================
// MAIN MUSIC PLAYER
// ============================================

export default function MusicPlayer() {
  const [index, setIndex] = useState(0);

  const [playing, setPlaying] = useState(false);

  const [elapsed, setElapsed] = useState(0);

  const [error, setError] = useState(false);

  const audio = useRef(null);

  const source = useRef(null);

  const start = useRef(0);

  const cache = useRef([]);

  const token = useRef(0);

  const song = songs[index];

  const duration = 6000 / song[4];

  const wrap = (i) =>
    (i + songs.length) % songs.length;

  // ==========================================
  // STOP CURRENT AUDIO
  // ==========================================

  function stop() {
    token.current++;

    if (source.current) {
      source.current.onended = null;

      source.current.stop();

      source.current = null;
    }

    setPlaying(false);
  }

  // ==========================================
  // PAUSE AUDIO
  // ==========================================

  function pause() {
    if (audio.current && source.current) {
      setElapsed(
        Math.min(
          duration,
          audio.current.currentTime - start.current
        )
      );
    }

    stop();
  }

  // ==========================================
  // SELECT AND PLAY SONG
  // ==========================================

  async function select(
    i,
    offset = 0,
    play = true
  ) {
    stop();

    const id = token.current;

    setIndex(i);

    setElapsed(offset);

    setError(false);

    if (!play) return;

    try {
      const ctx =
        audio.current ??= new AudioContext();

      await ctx.resume();

      if (token.current !== id) return;

      const node = ctx.createBufferSource();

      // Cache generated audio
      node.buffer =
        cache.current[i] ??= compose(
          ctx,
          songs[i]
        );

      node.connect(ctx.destination);

      // Automatically play next song
      node.onended = () => {
        select(wrap(i + 1));
      };

      start.current =
        ctx.currentTime - offset;

      source.current = node;

      node.start(0, offset);

      setPlaying(true);
    } catch {
      setError(true);

      setPlaying(false);
    }
  }

  // ==========================================
  // UPDATE MUSIC PROGRESS
  // ==========================================

  useEffect(() => {
    if (!playing) return;

    const timer = setInterval(() => {
      if (!audio.current) return;

      setElapsed(
        Math.min(
          duration,
          audio.current.currentTime - start.current
        )
      );
    }, 200);

    return () => clearInterval(timer);
  }, [playing, duration]);

  // ==========================================
  // CLEANUP AUDIO
  // ==========================================

  useEffect(() => {
    return () => {
      token.current++;

      if (source.current) {
        source.current.onended = null;
      }

      audio.current?.close();

      audio.current = null;
    };
  }, []);

  return (
    <section
      aria-label="Feelora music collection"
      className="
        relative
        isolate
        mt-8
        w-full
        overflow-hidden
        border-b
        border-black/10
        bg-white
        text-[#151515]
      "
    >
      {/* =====================================
          MAIN TWO-COLUMN LAYOUT
      ===================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          max-w-[1600px]
          grid-cols-1
          items-center
          gap-14
          px-5
          pb-6
          pt-16
          md:px-10
          md:pt-20
          lg:grid-cols-2
          lg:gap-16
          lg:px-[clamp(120px,11vw,180px)]
          lg:py-28
          xl:gap-24
        "
      >
        {/* =====================================
            LEFT SIDE — MUSIC PLAYER
        ===================================== */}

        <div
          className="
            relative
            min-w-0
            w-full
          "
        >
          {/* ===================================
              3D CASSETTE POSTER CAROUSEL
          =================================== */}

          <div
            className="
              relative
              mx-auto
              h-[clamp(220px,28vw,350px)]
              w-full
              max-w-[700px]
              [perspective:1100px]
            "
          >
            {songs.map(
              ([name, photo, color], i) => {
                const d =
                  wrap(i - index + 2) - 2;

                const distance = Math.abs(d);

                const active = d === 0;

                return (
                  <button
                    type="button"
                    key={name}
                    aria-label={`Select ${name}`}
                    aria-pressed={active}
                    onClick={() => {
                      if (active) {
                        playing
                          ? pause()
                          : select(index, elapsed);
                      } else {
                        select(i, 0, playing);
                      }
                    }}
                    className="
                      absolute
                      left-1/2
                      top-0
                      h-full
                      w-[40%]
                      max-w-[270px]
                      overflow-hidden
                      rounded-2xl
                      border
                      border-black/10
                      bg-black
                      text-white
                      motion-safe:transition-all
                      motion-safe:duration-700
                      motion-safe:ease-out
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-primary
                    "
                    style={{
                      zIndex: 3 - distance,

                      transform: `
                        translateX(-50%)
                        translateX(${
                          d *
                          (distance === 1
                            ? 58
                            : 46)
                        }%)
                        rotateY(${-d * 20}deg)
                        scale(${
                          1 - distance * 0.14
                        })
                      `,

                      filter: `
                        brightness(${
                          1 - distance * 0.18
                        })
                      `,

                      boxShadow: active
                        ? "0 25px 50px -15px rgba(0,0,0,0.35)"
                        : "0 12px 25px -12px rgba(0,0,0,0.22)",
                    }}
                  >
                    {/* Album photograph */}
                    <img
                      src={
                        galleryImages.find(
                          (p) => p.id === photo
                        )?.src
                      }
                      alt=""
                      draggable={false}
                      className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        object-cover
                      "
                    />

                    {/* Poster gradient */}
                    <span
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/20
                        to-transparent
                      "
                    />

                    {/* Tape number */}
                    <span
                      className="
                        absolute
                        left-3
                        top-3
                        font-mono
                        text-[8px]
                        uppercase
                        tracking-[0.2em]
                        text-white/90
                        md:text-[10px]
                      "
                    >
                      Tape 0{i + 1}
                    </span>

                    {/* Song title */}
                    <span
                      className="
                        absolute
                        inset-x-0
                        bottom-[30%]
                        px-2
                        font-heading
                        text-[22px]
                        leading-none
                        text-white
                        md:text-3xl
                        xl:text-4xl
                      "
                    >
                      {name}
                    </span>

                    {/* =========================
                        CASSETTE TAPE BODY
                    ========================= */}

                    <span
                      className="
                        absolute
                        inset-x-[8%]
                        bottom-[6%]
                        flex
                        h-[21%]
                        items-center
                        justify-around
                        rounded-lg
                        border
                        border-white/30
                        bg-[#171717]
                        shadow-inner
                      "
                    >
                      {/* Animated cassette reels */}
                      {[0, 1].map((r) => (
                        <span
                          key={r}
                          className="
                            grid
                            aspect-square
                            h-[72%]
                            place-items-center
                            rounded-full
                            border-2
                            border-black
                            motion-safe:animate-[spin_3s_linear_infinite]
                          "
                          style={{
                            animationPlayState:
                              playing && active
                                ? "running"
                                : "paused",

                            background: `
                              repeating-conic-gradient(
                                #eee1c8 0deg 18deg,
                                #453a32 18deg 60deg
                              )
                            `,
                          }}
                        >
                          {/* Reel center */}
                          <span
                            className="
                              size-1/2
                              rounded-full
                              bg-black
                            "
                          />
                        </span>
                      ))}

                      {/* Cassette tape window */}
                      <span
                        className="
                          absolute
                          h-1/3
                          w-[22%]
                          rounded-sm
                          border
                          border-white/30
                        "
                        style={{
                          background: color,
                        }}
                      />
                    </span>
                  </button>
                );
              }
            )}
          </div>

          {/* ===================================
              CURRENT SONG INFORMATION
          =================================== */}

          <div
            className="
              mt-9
              text-center
            "
            aria-live="polite"
          >
            <h3
              key={song[0]}
              className="
                font-heading
                text-3xl
                leading-tight
                tracking-[-0.01em]
                text-black
                motion-safe:animate-in
                motion-safe:fade-in
                motion-safe:duration-500
                md:text-4xl
              "
            >
              {song[0]}
            </h3>

            <p
              className="
                mt-2
                font-mono
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-black/55
              "
            >
              Sitar & Tabla · {song[4]} BPM
            </p>
          </div>

          {/* ===================================
              MUSIC CONTROL PANEL
          =================================== */}

          <div
            className="
              mx-auto
              mt-6
              flex
              w-full
              max-w-[440px]
              flex-col
              items-center
              gap-4
              rounded-[28px]
              border
              border-black/10
              bg-white
              px-6
              py-5
              text-black
              shadow-[0_12px_45px_rgba(0,0,0,0.07)]
            "
          >
            {/* Playback controls */}
            <div
              className="
                flex
                items-center
                justify-center
                gap-8
              "
            >
              {/* Previous song */}
              <button
                type="button"
                aria-label="Previous track"
                onClick={() =>
                  select(
                    wrap(index - 1),
                    0,
                    playing
                  )
                }
                className="
                  rounded-full
                  p-3
                  text-black
                  transition-all
                  duration-300
                  hover:scale-110
                  hover:bg-black/5
                  active:scale-95
                "
              >
                <SkipBack
                  size={22}
                  fill="currentColor"
                />
              </button>

              {/* Play and pause */}
              <button
                type="button"
                aria-label={
                  playing ? "Pause" : "Play"
                }
                onClick={() =>
                  playing
                    ? pause()
                    : select(index, elapsed)
                }
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-black
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:bg-neutral-800
                  active:scale-95
                "
              >
                {playing ? (
                  <Pause
                    size={23}
                    fill="currentColor"
                  />
                ) : (
                  <Play
                    size={23}
                    fill="currentColor"
                    className="ml-1"
                  />
                )}
              </button>

              {/* Next song */}
              <button
                type="button"
                aria-label="Next track"
                onClick={() =>
                  select(
                    wrap(index + 1),
                    0,
                    playing
                  )
                }
                className="
                  rounded-full
                  p-3
                  text-black
                  transition-all
                  duration-300
                  hover:scale-110
                  hover:bg-black/5
                  active:scale-95
                "
              >
                <SkipForward
                  size={22}
                  fill="currentColor"
                />
              </button>
            </div>

            {/* =================================
                MUSIC PROGRESS BAR
            ================================= */}

            <div
              className="
                flex
                w-full
                items-center
                gap-3
                font-mono
                text-[11px]
                text-black/60
              "
            >
              {/* Current time */}
              <span>{time(elapsed)}</span>

              {/* Seek bar */}
              <input
                aria-label="Seek"
                type="range"
                min="0"
                max={duration}
                step="0.1"
                value={Math.min(elapsed, duration)}
                onChange={(e) =>
                  select(
                    index,
                    Number(e.target.value),
                    playing
                  )
                }
                className="
                  h-1
                  min-w-0
                  flex-1
                  cursor-pointer
                  accent-black
                "
              />

              {/* Total duration */}
              <span>{time(duration)}</span>
            </div>
          </div>

          {/* ===================================
              SONG INDICATORS
          =================================== */}

          <div
            className="
              mt-6
              flex
              items-center
              justify-center
              gap-1
            "
          >
            {songs.map(([name], i) => (
              <button
                type="button"
                key={name}
                aria-label={`Select ${name}`}
                aria-pressed={index === i}
                onClick={() =>
                  select(i, 0, playing)
                }
                className="
                  flex
                  h-8
                  min-w-6
                  items-center
                  justify-center
                "
              >
                <span
                  className={`
                    block
                    h-1.5
                    rounded-full
                    transition-all
                    duration-500
                    ${
                      index === i
                        ? "w-8 bg-black"
                        : "w-1.5 bg-black/25"
                    }
                  `}
                />
              </button>
            ))}
          </div>

          {/* Music error message */}
          {error && (
            <p
              role="alert"
              className="
                mt-3
                text-center
                text-sm
                text-red-700
              "
            >
              Playback unavailable. Please try again.
            </p>
          )}
        </div>

        {/* =====================================
            RIGHT SIDE — CREATIVE CONTENT
        ===================================== */}

        <div
          className="
            flex
            w-full
            flex-col
            items-start
            justify-center
            lg:pl-4
            xl:pl-8
          "
        >
          {/* Editorial heading */}
          <div
            className="
              mb-7
              flex
              items-center
              gap-4
            "
          >
            <span
              className="
                h-px
                w-10
                bg-[#842e3b]
              "
            />

            <Music2
              size={16}
              className="text-[#842e3b]"
            />

            <p
              className="
                font-mono
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-[#842e3b]
                md:text-[11px]
              "
            >
              Our Original Melodies
            </p>
          </div>

          {/* ===================================
              CREATIVE MAIN HEADING
          =================================== */}

          <h2
            className="
              max-w-2xl
              font-heading
              text-[clamp(2.8rem,5vw,5.5rem)]
              font-normal
              leading-[1.03]
              tracking-[-0.035em]
              text-[#171717]
            "
          >
            Every love story

            <br />

            deserves its own

            <br />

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

          {/* ===================================
              DECORATIVE DIVIDER
          =================================== */}

          <div
            className="
              mb-7
              mt-8
              flex
              items-center
              gap-3
            "
          >
            <span
              className="
                h-px
                w-20
                bg-black/25
              "
            />

            <span
              className="
                h-1.5
                w-1.5
                rotate-45
                bg-[#842e3b]
              "
            />

            <span
              className="
                h-px
                w-8
                bg-black/25
              "
            />
          </div>

          {/* ===================================
              MUSIC DESCRIPTION
          =================================== */}

          <div
            className="
              max-w-lg
              space-y-5
            "
          >
            <p
              className="
                text-[15px]
                font-normal
                leading-[1.9]
                tracking-[0.015em]
                text-black/70
                md:text-base
              "
            >
              A photograph brings back a face.
              A melody brings back the way you felt
              when you first saw it.
            </p>

            <p
              className="
                text-[15px]
                font-normal
                leading-[1.9]
                tracking-[0.015em]
                text-black/60
                md:text-base
              "
            >
              Inspired by the warmth of Indian weddings,
              our instrumental collection follows the
              rhythm of a celebration — from the quiet
              anticipation of getting ready to the joy
              of everyone dancing together.
            </p>

            <p
              className="
                text-[15px]
                font-normal
                leading-[1.9]
                tracking-[0.015em]
                text-black/60
                md:text-base
              "
            >
              Explore five original compositions with
              synthesized sitar and tabla sounds, each
              imagined for a different moment in your
              story.
            </p>
          </div>

          {/* ===================================
              CREATIVE QUOTE
          =================================== */}

          <blockquote
            className="
              mt-8
              max-w-lg
              border-l
              border-[#842e3b]/50
              pl-5
              font-heading
              text-[24px]
              italic
              leading-[1.35]
              text-[#842e3b]
              md:text-[28px]
            "
          >
            “Some memories are meant to be heard.”
          </blockquote>

          {/* ===================================
              CONTACT BUTTON
          =================================== */}

          <FilmLink
            to="/contact"
            search={{ intent: "quote" }}
            className="
              group
              mt-10
              inline-flex
              items-center
              gap-4
              border-b
              border-black/40
              pb-2
              font-mono
              text-[11px]
              uppercase
              tracking-[0.2em]
              text-black
              transition-colors
              duration-300
              hover:border-[#842e3b]
              hover:text-[#842e3b]
            "
          >
            Let’s tell your story

            <ArrowUpRight
              size={17}
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </FilmLink>
        </div>
      </div>

      {/* =====================================
          BOTTOM PHOTOGRAPHY STICKERS

          LEFT  — PHOTOGRAPHER
          RIGHT — STUDIO LIGHT
      ===================================== */}

      <MusicStickers />
    </section>
  );
}