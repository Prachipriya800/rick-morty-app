import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import App from "./App";
import CharacterList from "./pages/CharacterList";
import CharacterDetail from "./pages/CharacterDetail";

// Root route
const rootRoute = createRootRoute({
  component: App,
});

// List page
const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/", // matches "/"
  component: CharacterList,
});

// Detail page
const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "character/$id", // matches "/character/:id"
  component: CharacterDetail,
});

// Add children and create router
const routeTree = rootRoute.addChildren([listRoute, detailRoute]);
export const router = createRouter({ routeTree });

// TS type registration
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
