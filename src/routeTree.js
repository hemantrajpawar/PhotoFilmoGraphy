import { createRoute } from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root";
import { Route as route0 } from "./routes/index";
import { Route as route1 } from "./routes/about";
import { Route as route2 } from "./routes/contact";
import { Route as route3 } from "./routes/gallery";
import { Route as route4 } from "./routes/services";
import { Route as route5 } from "./routes/testimonials";
import { LoginPage as auth0 } from "./components/auth/LoginPage";
import { RegisterPage as auth1 } from "./components/auth/RegisterPage";
import { ForgotPasswordPage as auth2 } from "./components/auth/ForgotPasswordPage";
import { ResetPasswordPage as auth3 } from "./components/auth/ResetPasswordPage";
import { MfaPage as auth4 } from "./components/auth/MfaPage";
import { MfaPage as auth5 } from "./components/auth/MfaPage";
import { ConsentPage as auth6 } from "./components/auth/ConsentPage";
import {
  Route as weddingRoute,
} from "./routes/wedding-events";

export const routeTree = rootRoute.addChildren([
  route0.update({ id: "/", path: "/", getParentRoute: () => rootRoute }),
  route1.update({ id: "/about", path: "/about", getParentRoute: () => rootRoute }),
  route2.update({ id: "/contact", path: "/contact", getParentRoute: () => rootRoute }),
  route3.update({ id: "/gallery", path: "/gallery", getParentRoute: () => rootRoute }),
  route4.update({ id: "/services", path: "/services", getParentRoute: () => rootRoute }),
  route5.update({ id: "/testimonials", path: "/testimonials", getParentRoute: () => rootRoute }),
  weddingRoute.update({
  id: "/wedding-events",
  path: "/wedding-events",
  getParentRoute: () => rootRoute,
}),
  createRoute({ getParentRoute: () => rootRoute, path: "/login", component: auth0, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/register", component: auth1, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/forgot-password", component: auth2, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/reset-password", component: auth3, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/mfa", component: auth4, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/auth/mfa", component: auth5, validateSearch: (search) => search }),
  createRoute({ getParentRoute: () => rootRoute, path: "/oauth/consent", component: auth6, validateSearch: (search) => search })
]);
