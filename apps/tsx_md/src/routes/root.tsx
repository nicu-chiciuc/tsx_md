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

export const Route = createRootRoute({
  shellComponent: RootDocument,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Typescript-oriented blog of Nicu Chiciuc",
      },
      {
        name: "description",
        content:
          "Contains articles and tools related to TypeScript, JSX, and Markdown.",
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
});
