import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/NotFoundPage";

// Every path that no other route takes. As a route of its own, it renders in the SPA shell like any
// page; the root's notFoundComponent would replace the whole document and fail hydration.
export const Route = createFileRoute("/$")({
  component: NotFoundPage,
});
