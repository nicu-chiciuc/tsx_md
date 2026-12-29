import type { ReactNode } from "react";

export type ProjectGlyph =
  | "apl"
  | "circles"
  | "gears"
  | "hurt"
  | "impossible"
  | "piano"
  | "planable"
  | "pull-request"
  | "spiro"
  | "triangles";

export interface Project {
  description: ReactNode;
  glyph?: ProjectGlyph;
  host?: string;
  icon?: string;
  name: string;
  url: string;
}

export interface DatedProject extends Project {
  year: number;
}

export const TOOLS: readonly Project[] = [
  {
    description:
      "See which commit is live and open pull request previews for your Alchemy stacks.",
    host: "samebase.com",
    icon: "https://samebase.com/favicon-32.png",
    name: "Samebase",
    url: "https://samebase.com",
  },
  {
    description: (
      <>
        Open-source OpenID Connect provider implementing the IETF{" "}
        <a
          href="https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-gray-300 underline-offset-[3px] hover:decoration-gray-900"
        >
          OAuth Client ID Metadata Document
        </a>{" "}
        draft. Add Google and GitHub sign-in without registering an OAuth app.
      </>
    ),
    host: "login.samebase.com",
    icon: "https://login.samebase.com/favicon.ico",
    name: "Samebase Login",
    url: "https://login.samebase.com",
  },
  {
    description:
      "Legislation of the Republic of Moldova (110k+ acts), with cross-links and fast search.",
    host: "legix.md",
    icon: "https://legix.md/favicon-32.png",
    name: "Legix",
    url: "https://legix.md",
  },
  {
    description:
      "Browser game testing, product reviews, and agent task comparisons.",
    host: "scout.samebase.com",
    icon: "https://scout.samebase.com/scout-mark.png",
    name: "TrailScout",
    url: "https://scout.samebase.com",
  },
];

export const CONTRIBUTIONS: readonly DatedProject[] = [
  {
    glyph: "pull-request",
    name: "Alchemy #4244",
    description: "deploy Convex apps without the Convex CLI",
    url: "https://github.com/alchemy-run/alchemy/pull/4244",
    year: 2026,
  },
  {
    glyph: "pull-request",
    name: "Distilled #2599",
    description: "the Convex deployment API used by Alchemy",
    url: "https://github.com/alchemy-run/distilled/pull/2599",
    year: 2026,
  },
  {
    glyph: "pull-request",
    name: "Darklang #4840",
    description: (
      <>
        tuple destructuring in <code>let</code> bindings
      </>
    ),
    url: "https://github.com/darklang/dark/pull/4840",
    year: 2023,
  },
  {
    glyph: "pull-request",
    name: "p5.js #138",
    description: (
      <>
        repeatable random sequences with <code>randomSeed()</code>
      </>
    ),
    url: "https://github.com/processing/p5.js/pull/138",
    year: 2014,
  },
];

export const EXPERIMENTS: readonly Project[] = [
  {
    description:
      "A real-time 3D MIDI visualizer that plans finger and toe movements using dynamic programming and inverse kinematics.",
    glyph: "piano",
    host: "piano.tsx.md",
    name: "Piano Feet",
    url: "https://piano.tsx.md/",
  },
  {
    description:
      "Movies, a singing voice and games on an Ableton Push 3 over WebUSB, with a 3D twin of the Push in the browser.",
    host: "push.tsx.md",
    icon: "https://push.tsx.md/favicon.svg",
    name: "Push 3 Twin",
    url: "https://push.tsx.md",
  },
  {
    description: "An interactive 3D cover sung by a simulated vocal tract.",
    glyph: "hurt",
    name: "Hurt",
    url: "https://hurt.tsx.md/",
    host: "hurt.tsx.md",
  },
  {
    description:
      "Draw a shape, repeat it along each line to make a fractal, and share it with a link.",
    host: "iterseg.tsx.md",
    icon: "https://iterseg.tsx.md/favicon.svg",
    name: "Iterseg",
    url: "https://iterseg.tsx.md",
  },
  {
    description:
      "A shared Game of Life written in APL and running on a Durable Object.",
    glyph: "apl",
    name: "Built in APL",
    url: "https://maybeapl.tsx.md",
    host: "maybeapl.tsx.md",
  },
];

export const GAMES: readonly Project[] = [
  {
    description:
      "Chess variant inspired by Chess Plus where pieces can merge and split.",
    host: "chessmerge.com",
    icon: "https://chessmerge.com/bishop_horse.svg",
    name: "ChessMerge",
    url: "https://chessmerge.com",
  },
  {
    description:
      "A downhill marble racing game on Roblox where you steer your marble through wooden tracks.",
    host: "tumblepine.com",
    icon: "https://tumblepine.com/icon.png",
    name: "Tumblepine",
    url: "https://tumblepine.com",
  },
  {
    description: "A wooden 3D board game for two players.",
    icon: "https://insightful-crow-151.eu-west-1.convex.site/favicon.svg",
    name: "Score Four",
    url: "https://insightful-crow-151.eu-west-1.convex.site",
  },
];

export const EARLIER_WORK: readonly DatedProject[] = [
  {
    description: "interactive SVG geometry study",
    glyph: "planable",
    name: "Planable Logo",
    url: "https://planable-logo.pfp.workers.dev",
    year: 2019,
  },
  {
    description: "recursive circle canvas, 4 static files",
    glyph: "circles",
    name: "Fractal Circles",
    url: "https://fractal-circles.pfp.workers.dev",
    year: 2018,
  },
  {
    description: "interlocking gears demo in Elm 0.18",
    glyph: "gears",
    name: "Elm Gears",
    url: "https://elm-gears-challenge.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "Delaunay triangulation & text-to-triangles",
    glyph: "triangles",
    name: "Triangle Image",
    url: "https://triangle-image.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "interactive optical illusion (JSMD #0)",
    glyph: "impossible",
    name: "Impossible Object",
    url: "https://impossible-object.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "multi-arm rotating spirograph",
    glyph: "spiro",
    name: "Spiro",
    url: "https://spiro.pfp.workers.dev",
    year: 2015,
  },
];
