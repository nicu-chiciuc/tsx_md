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
  resource?: { label: string; url: string };
  url: string;
}

export interface DatedProject extends Project {
  year: number;
}

export const SELECTED_PROJECTS: readonly Project[] = [
  {
    description:
      "I built a dashboard for the 15 apps I moved to Alchemy. It shows which commit is live for each app and links to pull request previews.",
    host: "samebase.com",
    icon: "https://samebase.com/favicon-32.png",
    name: "Samebase",
    resource: {
      label: "Source code",
      url: "https://github.com/samebase/samebase",
    },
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
      "Search over 110,000 Moldovan legal acts, compare versions of a law and follow 2.4 million links between documents.",
    host: "legix.md",
    icon: "https://legix.md/favicon-32.png",
    name: "Legix",
    resource: {
      label: "Raw data",
      url: "https://github.com/nicu-chiciuc/raw-legis-md",
    },
    url: "https://legix.md",
  },
];

export const EXPERIENCE = [
  {
    title: "ClassDojo",
    years: "2024–2025",
    summary:
      "I worked on signup across web, iOS and Android so parents and kids could join without a school invitation.",
  },
  {
    title: "Robolex",
    years: "2023–2024",
    summary:
      "I co-founded Robolex and built the workflow that turned scanned invoices into draft legal claims.",
  },
  {
    title: "Gorgias",
    years: "2021–2023",
    summary:
      "I worked on the live chat widget for Shopify stores and built article navigation for the Help Center.",
  },
  {
    title: "Planable",
    years: "2018–2021",
    summary:
      "I built an Instagram Stories editor that showed edits while videos were still uploading. I also led the move to TypeScript and mentored three engineers.",
  },
];

export const EARLIER_EXPERIENCE = [
  {
    title: "Stefanini",
    years: "2017–2018",
    summary:
      "I built Angular interfaces and D3 visualizations for a .NET system that handled refinancing.",
  },
  {
    title: "Spark Research Labs",
    years: "2016",
    summary:
      "I was the main frontend developer, working with AngularJS and D3.",
  },
  {
    title: "Bully! Entertainment",
    years: "2015",
    summary: "I worked on virtual reality projects during a summer internship.",
  },
  {
    title: "National Center of Space Technologies",
    years: "2013–2014",
    summary: "I visualized data from sensors connected to an Arduino.",
  },
  {
    title: "Informatics Olympiads",
    years: "2011–2013",
    summary:
      "In 2011, I represented Moldova at the International Olympiad in Informatics and won silver at the Junior Balkan Olympiad. I took first place at Moldova’s national Olympiad in 2011 and 2013.",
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

export const TOOLS_AND_EXPERIMENTS: readonly Project[] = [
  {
    description:
      "A curated collection of voxel games, destructible worlds and physics simulations. Watch hundreds of demos from independent developers.",
    host: "voxel.tsx.md",
    icon: "https://voxel.tsx.md/cube.svg",
    name: "Voxel Builders",
    url: "https://voxel.tsx.md/",
  },
  {
    description:
      "AI agents that test websites in real browsers. Inspect their actions, screenshots and session replays.",
    host: "scout.samebase.com",
    icon: "https://scout.samebase.com/scout-mark.png",
    name: "TrailScout",
    url: "https://scout.samebase.com",
  },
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
