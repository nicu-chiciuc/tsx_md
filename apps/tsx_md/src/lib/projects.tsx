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
  icon?: string;
  name: string;
  url: string;
}

export interface DatedProject extends Project {
  year: number;
}

export const SELECTED_PROJECTS = [
  {
    name: "Samebase",
    url: "https://samebase.com",
    logo: "/projects/samebase.svg",
    logoSize: 48,
    description:
      "I built a dashboard to track live commits and pull request previews across my 15 Alchemy apps.",
    resource: {
      label: "Source code",
      url: "https://github.com/samebase/samebase",
    },
  },
  {
    name: "Samebase Login",
    url: "https://login.samebase.com",
    logo: "/projects/samebase.svg",
    logoSize: 48,
    description: (
      <>
        Open-source OpenID Connect provider implementing the IETF{" "}
        <a
          href="https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative underline decoration-slate-400 underline-offset-2 hover:text-blue-700 hover:decoration-current"
        >
          OAuth Client ID Metadata Document
        </a>{" "}
        draft.
      </>
    ),
    resource: {
      label: "Source code",
      url: "https://github.com/samebase/public-identity-broker",
    },
  },
  {
    name: "Legix",
    url: "https://legix.md",
    logo: "/projects/legix.png",
    logoSize: 44,
    description:
      "Search 110,000+ Moldovan legal acts, compare versions and follow 2.4 million cross-references.",
    resource: {
      label: "Raw data",
      url: "https://github.com/nicu-chiciuc/raw-legis-md",
    },
  },
];

export const EXPERIENCE = [
  {
    title: "ClassDojo",
    years: "2024–2025",
    summary:
      "Helped families join without a school invitation on web, iOS and Android.",
  },
  {
    title: "Robolex",
    years: "2023–2024",
    summary:
      "Co-founded Robolex and built a tool to turn invoice scans into draft legal claims.",
  },
  {
    title: "Gorgias",
    years: "2021–2023",
    summary:
      "Worked on live chat for Shopify stores and built Help Center navigation.",
  },
  {
    title: "Planable",
    years: "2018–2021",
    summary:
      "Built the Instagram Stories editor, led the move to TypeScript and mentored three engineers.",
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

export const FEATURED_CONTRIBUTIONS: readonly DatedProject[] = [
  {
    glyph: "pull-request",
    name: "Distilled",
    description: "Added 189 Convex API operations to the TypeScript SDK",
    url: "https://github.com/alchemy-run/distilled/pull/4336",
    year: 2027,
  },
  {
    glyph: "pull-request",
    name: "Alchemy",
    description: "Enabled Convex deployments without the Convex CLI",
    url: "https://github.com/alchemy-run/alchemy/pull/4244",
    year: 2026,
  },
  {
    glyph: "pull-request",
    name: "Chimera",
    description: "Mapped MIDI pressure to breath and slide to vocal brightness",
    url: "https://github.com/jamesondh/chimera-vocal-synth/pull/117",
    year: 2026,
  },
  {
    glyph: "pull-request",
    name: "Darklang",
    description: (
      <>
        Added tuple destructuring to <code>let</code> bindings
      </>
    ),
    url: "https://github.com/darklang/dark/pull/4840",
    year: 2023,
  },
  {
    glyph: "pull-request",
    name: "DefinitelyTyped",
    description: (
      <>
        Made <code>_id</code> optional when inserting documents in Meteor
      </>
    ),
    url: "https://github.com/DefinitelyTyped/DefinitelyTyped/pull/39933",
    year: 2019,
  },
  {
    glyph: "pull-request",
    name: "p5.js",
    description: (
      <>
        Implemented <code>randomSeed()</code> for repeatable random sequences
      </>
    ),
    url: "https://github.com/processing/p5.js/pull/138",
    year: 2014,
  },
];

export const TOOLS_AND_EXPERIMENTS: readonly Project[] = [
  {
    description: "A collection of voxel games and physics demos.",
    icon: "https://voxel.tsx.md/cube.svg",
    name: "Voxel Builders",
    url: "https://voxel.tsx.md/",
  },
  {
    description: "Watch AI agents test websites in real browsers.",
    icon: "https://scout.samebase.com/scout-mark.png",
    name: "TrailScout",
    url: "https://scout.samebase.com",
  },
  {
    description:
      "A 3D pianist that uses inverse kinematics to play MIDI with fingers and toes.",
    glyph: "piano",
    name: "Piano Feet",
    url: "https://piano.tsx.md/",
  },
  {
    description:
      "Beat the dust out of a 3D carpet, then zoom in to see individual wool fibers.",
    icon: "https://carpet.tsx.md/media/rose.png",
    name: "Moldovan Carpet",
    url: "https://carpet.tsx.md/",
  },
  {
    description: "A 3D twin of the Ableton Push 3, connected via WebUSB.",
    icon: "https://push.tsx.md/favicon.svg",
    name: "Push 3 Twin",
    url: "https://push.tsx.md",
  },
  {
    description: "An interactive 3D cover sung by a simulated vocal tract.",
    glyph: "hurt",
    name: "Hurt",
    url: "https://hurt.tsx.md/",
  },
  {
    description: "Draw a shape and turn it into a fractal in 2D or 3D.",
    icon: "https://iterseg.tsx.md/favicon.svg",
    name: "Iterseg",
    url: "https://iterseg.tsx.md",
  },
  {
    description: "A shared Game of Life in APL on a Durable Object.",
    glyph: "apl",
    name: "Built in APL",
    url: "https://maybeapl.tsx.md",
  },
  {
    description: "Chess with pieces that can merge and split.",
    icon: "https://chessmerge.com/bishop_horse.svg",
    name: "ChessMerge",
    url: "https://chessmerge.com",
  },
  {
    description: "Race marbles down wooden tracks in Roblox.",
    icon: "https://tumblepine.com/icon.png",
    name: "Tumblepine",
    url: "https://tumblepine.com",
  },
  {
    description: "Four in a row on a 3D wooden board.",
    icon: "https://insightful-crow-151.eu-west-1.convex.site/favicon.svg",
    name: "Score Four",
    url: "https://insightful-crow-151.eu-west-1.convex.site",
  },
];

export const EARLIER_WORK: readonly DatedProject[] = [
  {
    description: "Interactive SVG geometry study",
    glyph: "planable",
    name: "Planable Logo",
    url: "https://planable-logo.pfp.workers.dev",
    year: 2019,
  },
  {
    description: "Recursive circles drawn on canvas",
    glyph: "circles",
    name: "Fractal Circles",
    url: "https://fractal-circles.pfp.workers.dev",
    year: 2018,
  },
  {
    description: "Interlocking gears in Elm",
    glyph: "gears",
    name: "Elm Gears",
    url: "https://elm-gears-challenge.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "Delaunay triangulation for text and images",
    glyph: "triangles",
    name: "Triangle Image",
    url: "https://triangle-image.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "Interactive optical illusion",
    glyph: "impossible",
    name: "Impossible Object",
    url: "https://impossible-object.pfp.workers.dev",
    year: 2017,
  },
  {
    description: "A rotating spirograph with multiple arms",
    glyph: "spiro",
    name: "Spiro",
    url: "https://spiro.tsx.md",
    year: 2015,
  },
];
