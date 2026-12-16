import { useEffect } from "react";

// CSS snapping handles touch, keyboard and scrollbar movement. A mouse wheel
// can fall short of the midpoint or skip a panel with a single large step.
export default function useSectionScroll() {
  useEffect(() => {
    let lastEvent = -Infinity;
    let distance = 0;
    let moving = false;
    let settling = false;
    let timeout;

    function finish() {
      moving = false;
      clearTimeout(timeout);
    }

    function onWheel(event) {
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        document.body.style.overflow === "hidden" ||
        event.target.closest(
          "video, select, textarea, input, [role=dialog], [contenteditable], .overflow-auto, .overflow-y-auto",
        ) ||
        getComputedStyle(document.documentElement).scrollSnapType === "none"
      )
        return;

      // Let the next gesture start once the current one has settled. Momentum
      // events are part of the same gesture, even after smooth scrolling ends.
      if (event.timeStamp - lastEvent > 160) {
        distance = 0;
        settling = false;
      }
      lastEvent = event.timeStamp;
      if (moving || settling) {
        event.preventDefault();
        return;
      }

      const down = event.deltaY > 0;
      const panels = [...document.querySelectorAll(".scene")];
      const header = document.querySelector("header").getBoundingClientRect().bottom;
      // Taller panels must remain freely scrollable all the way to their edge.
      const index = panels.findIndex((panel) => {
        const rect = panel.getBoundingClientRect();
        return Math.abs(down ? rect.bottom - innerHeight : rect.top - header) <= 2;
      });
      if (index < 0) return;
      const next = panels[index + (down ? 1 : -1)];
      if (!next) return;

      event.preventDefault();
      distance += event.deltaY;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(distance) < 42) return;
      moving = true;
      settling = true;
      timeout = setTimeout(finish, 900);
      next.scrollIntoView({ block: down ? "start" : "end", behavior: "smooth" });
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("scrollend", finish);
    return () => {
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("scrollend", finish);
      clearTimeout(timeout);
    };
  }, []);
}
