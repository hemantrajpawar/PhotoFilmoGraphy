import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      {
        title: "Our Gallery — Feelora Films and Photography",
      },
    ],
  }),

  component: lazyRouteComponent(() => import("@/components/gallery/GalleryPage")),
});
