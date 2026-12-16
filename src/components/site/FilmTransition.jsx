import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import useReducedMotion from "@/lib/useReducedMotion";

const FilmNavContext = createContext(() => {});
export const useFilmNav = () => useContext(FilmNavContext);

const STRIP_COUNT = 4;
const COVER_MS = 660;
const RETRACT_MS = 620;
const STRIP_HEIGHT = 50;
const STRIP_STAGGER = 34;
const STRIP_START = -24;
const DIAGONAL_DEG = -10;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Strips stay tilted the whole time and travel along their own axis, so the
// sweep reads as a diagonal path rather than a horizontal slide.
function stripTransform(strip, covered) {
  const tilt = `rotate(${DIAGONAL_DEG}deg)`;
  if (covered) return `${tilt} translate3d(0, 0, 0)`;
  const x = strip.fromLeft ? -125 : 125;
  return `${tilt} translate3d(${x}vw, ${strip.drift}vh, 0)`;
}

function makeStrips() {
  return Array.from({ length: STRIP_COUNT }, (_, index) => {
    const fromLeft = index % 2 === 0;
    return {
      id: index,
      fromLeft,
      drift: fromLeft ? 16 : -16,
      top: STRIP_START + index * STRIP_STAGGER,
      inMs: 380 + Math.round(Math.random() * 70),
      outMs: 360 + Math.round(Math.random() * 70),
      inDelay: index * 55,
      outDelay: (STRIP_COUNT - 1 - index) * 50,
    };
  });
}

async function waitForFirstImage(budget = 800) {
  await nextFrame();
  const images = Array.from(document.querySelectorAll("main img"));
  const visible = images.find((image) => {
    const box = image.getBoundingClientRect();
    return box.top < window.innerHeight && box.bottom > 0;
  });
  if (!visible || visible.complete) return;
  await Promise.race([
    new Promise((resolve) => {
      visible.addEventListener("load", resolve, { once: true });
      visible.addEventListener("error", resolve, { once: true });
    }),
    sleep(budget),
  ]);
}

export function FilmTransitionProvider({ children }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [strips, setStrips] = useState([]);
  const [covered, setCovered] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      if (!busy.current) return;
      busy.current = false;
      setCovered(false);
      setStrips([]);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const filmNavigate = useCallback(
    async ({ to, hash, search }) => {
      if (busy.current) return;
      if (reduced) {
        router.navigate({ to, hash, search });
        return;
      }

      busy.current = true;
      const guard = setTimeout(() => {
        busy.current = false;
        setCovered(false);
        setStrips([]);
      }, 3400);

      setStrips(makeStrips());
      setCovered(false);
      await nextFrame();
      setCovered(true);
      await sleep(COVER_MS);

      try {
        await router.navigate({ to, hash, search });
      } catch (error) {
        // The route change failed; the strips still retract so nobody is trapped.
      }

      if (hash) {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo(0, 0);
      }

      await waitForFirstImage(800);
      setCovered(false);
      await sleep(RETRACT_MS);

      setStrips([]);
      busy.current = false;
      clearTimeout(guard);
    },
    [reduced, router],
  );

  return (
    <FilmNavContext.Provider value={filmNavigate}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
        style={{ pointerEvents: strips.length ? "auto" : "none" }}
      >
        {strips.map((strip) => (
          <div
            key={strip.id}
            className="film-strip absolute overflow-hidden bg-background shadow-[inset_0_1px_0_rgba(247,244,238,0.14),inset_0_-1px_0_rgba(0,0,0,0.6),0_30px_90px_-20px_rgba(0,0,0,0.85)]"
            style={{
              left: "-15vw",
              width: "130vw",
              top: `${strip.top}vh`,
              height: `${STRIP_HEIGHT}vh`,
              transform: stripTransform(strip, covered),
              transition: `transform ${covered ? strip.inMs : strip.outMs}ms cubic-bezier(0.22, 0.61, 0.36, 1) ${covered ? strip.inDelay : strip.outDelay}ms`,
            }}
          >
            <div className="absolute inset-0 film-wear" />
            <div className="film-edge absolute inset-x-0 top-[2px] h-2" />
            <div className="film-edge absolute inset-x-0 bottom-[2px] h-2" />
            <div className="absolute inset-x-0 top-3 h-7 sprockets opacity-90" />
            <div className="absolute inset-x-0 bottom-3 h-7 sprockets opacity-90" />
            <div className="film-frames absolute inset-x-0 bottom-[26%] top-[26%]" />
            <div className="film-grain absolute inset-0" />
          </div>
        ))}
      </div>
    </FilmNavContext.Provider>
  );
}