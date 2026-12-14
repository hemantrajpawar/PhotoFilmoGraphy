import { HeadContent, Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { FilmTransitionProvider } from "@/components/site/FilmTransition";
import { OverlayProvider } from "@/components/site/OverlayContext";
import SiteLayout from "@/components/site/SiteLayout";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Feelora Films and Photography" },
      {
        name: "description",
        content:
          "Feelora Films and Photography — wedding films, pre-wedding portraits and family celebrations, photographed on location wherever the work is.",
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
});

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const standalone = ["/login", "/register", "/forgot-password", "/reset-password", "/mfa", "/auth/mfa", "/oauth/consent"].includes(pathname);
  return (
    <AuthProvider>
      <FilmTransitionProvider>
        <OverlayProvider>
          <HeadContent />
          {standalone ? <Outlet /> : <SiteLayout><Outlet /></SiteLayout>}
        </OverlayProvider>
      </FilmTransitionProvider>
      <Toaster />
    </AuthProvider>
  );
}

