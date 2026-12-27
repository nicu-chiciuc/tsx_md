import {
  IconBrandX,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandTiktok,
} from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import { ProjectIcon } from "@/components/ProjectIcon";
import {
  APPS,
  PRE_AI_TRINKETS,
  TRINKETS,
  type TrinketProject,
} from "@/lib/projects";
import { GithubCorner } from "@/my_components/githubCorner/githubForkIcon";
import { MainNavigationMenu } from "@/my_components/mainNavMenu";

const inlineLinkClassName =
  "text-gray-900 underline decoration-gray-300 underline-offset-[3px] hover:decoration-gray-900";
const contactEmail = "nicuchiciuc@gmail.com";

const socialProfiles = [
  { label: "X", href: "https://x.com/NicuChiciuc", Icon: IconBrandX },
  {
    label: "GitHub",
    href: "https://github.com/nicu-chiciuc",
    Icon: IconBrandGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chiciuc/",
    Icon: IconBrandLinkedin,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Nicu-Chiciuc",
    Icon: IconBrandYoutube,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nicu.chiciuc/",
    Icon: IconBrandInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@nicu_tsx",
    Icon: IconBrandTiktok,
  },
];

function TrinketList({ items }: { items: readonly TrinketProject[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((item) => (
        <li
          key={item.name}
          className="flex items-start justify-between gap-4 text-[14.5px] leading-snug"
        >
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="mt-[2px] flex shrink-0 items-center">
              <ProjectIcon glyph={item.glyph} icon={item.icon} size={16} />
            </span>
            <span className="min-w-0">
              <a
                href={item.url}
                rel="noopener noreferrer"
                target="_blank"
                className={inlineLinkClassName}
              >
                {item.name}
              </a>
              <span className="text-gray-500">: {item.description}</span>
            </span>
          </div>
          <span className="shrink-0 pt-[1px] text-[13px] tabular-nums text-gray-400">
            {item.year}
          </span>
        </li>
      ))}
    </ul>
  );
}

function IndexPage() {
  return (
    <div className="relative flex flex-1 flex-col bg-white">
      <GithubCorner />
      <MainNavigationMenu />

      <main className="mx-auto w-full max-w-[600px] flex-1 px-5 pt-8 pb-16">
        <header className="grid items-center gap-y-3 sm:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="text-xl font-semibold tracking-tight text-gray-950">
              Nicu Chiciuc
            </h1>
            <span className="text-sm text-gray-500">Software engineer</span>
          </div>
          <p className="text-[15px] leading-relaxed text-gray-800 sm:col-span-2">
            Hiring or have a project in mind?{" "}
            <a href={`mailto:${contactEmail}`} className={inlineLinkClassName}>
              {contactEmail}
            </a>
          </p>
          <nav
            aria-label="Social profiles"
            className="-mx-2 flex items-center gap-1 text-gray-600 sm:col-start-2 sm:row-start-1"
          >
            {socialProfiles.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                rel="noopener noreferrer"
                target="_blank"
                className="flex size-10 items-center justify-center rounded-md hover:bg-gray-100 hover:text-gray-950 focus-visible:outline-2 sm:size-9"
              >
                <Icon aria-hidden="true" size={20} stroke={1.8} />
              </a>
            ))}
          </nav>
        </header>

        <section className="mt-10">
          <h2 className="m-0 mb-3.5 text-[13px] font-semibold tracking-[0.01em] text-gray-900">
            Apps
          </h2>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {APPS.map((app) => (
              <li key={app.name} className="flex items-start gap-3">
                <span className="mt-[3px] flex shrink-0 items-center">
                  <ProjectIcon icon={app.icon} size={20} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 text-[15px]">
                    <a
                      href={app.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      className={`font-semibold ${inlineLinkClassName}`}
                    >
                      {app.name}
                    </a>
                    <span className="text-[13px] text-gray-500">
                      {app.host}
                    </span>
                  </div>
                  <p className="mt-0.5 mb-0 text-[14px] leading-snug text-gray-600">
                    {app.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="m-0 text-[13px] font-semibold tracking-[0.01em] text-gray-900">
            Trinkets
          </h2>
          <p className="mt-1 mb-3.5 text-[13px] text-gray-500">
            Small apps and experiments built recently with coding agents.
          </p>
          <TrinketList items={TRINKETS} />
        </section>

        <section className="mt-10">
          <h2 className="m-0 text-[13px] font-semibold tracking-[0.01em] text-gray-900">
            Pre-AI trinkets
          </h2>
          <p className="mt-1 mb-3.5 text-[13px] text-gray-500">
            Small things I wrote by hand before AI.
          </p>
          <TrinketList items={PRE_AI_TRINKETS} />
        </section>
      </main>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: IndexPage,
});
