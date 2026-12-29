import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import "@/styles.css";
import { NotFoundPage } from "@/components/NotFoundPage";
import { SamebaseAttribution } from "@/components/SamebaseAttribution";

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          {children}
          <footer className="mx-auto w-full max-w-3xl px-5 py-3 text-right text-gray-500">
            <SamebaseAttribution />
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  );
}

const title = "Nicu Chiciuc — Software Engineer";
const description =
  "Nicu Chiciuc’s engineering portfolio, open source contributions and writing. Explore developer tools, interactive 3D experiments and games.";

export const Route = createRootRoute({
  shellComponent: RootDocument,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  notFoundComponent: NotFoundPage,
});
