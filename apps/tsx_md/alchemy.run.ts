import * as Cloudflare from "@alchemy.run/cloudflare";
import { withRunRecord } from "@samebase/alchemy-kit/run-record";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
  "nicu-chiciuc/tsx_md/apps/tsx_md",
  {
    providers: Cloudflare.providers(),
    state: withRunRecord(Cloudflare.state()),
  },
  Effect.gen(function* () {
    const { stage } = yield* Alchemy.Stack;
    const site = yield* Cloudflare.Worker("Site", {
      name: stage === "prod" ? "tsx-tsx-md" : `tsx-tsx-md-${stage}`,
      // Prerendered pages and files first; the Worker only answers paths without a file.
      main: "./src/worker.ts",
      assets: {
        directory: "./dist/client",
        htmlHandling: "drop-trailing-slash",
        notFoundHandling: "none",
      },
      compatibility: { date: "2026-05-14" },
      workersDev: { enabled: true, previewsEnabled: true },
    }).pipe(Alchemy.RemovalPolicy.retain(stage === "prod"));

    return { url: site.url };
  }),
);
