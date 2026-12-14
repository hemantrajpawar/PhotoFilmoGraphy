import { Route as rootRoute } from "./routes/__root";
import { Route as route0 } from "./routes/index";
import { Route as route1 } from "./routes/about";
import { Route as route2 } from "./routes/contact";
import { Route as route3 } from "./routes/gallery";
import { Route as route4 } from "./routes/services";
import { Route as route5 } from "./routes/testimonials";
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
]);
