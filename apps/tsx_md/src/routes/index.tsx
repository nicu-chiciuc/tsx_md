import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconChevronDown,
} from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ProjectIcon } from "@/components/ProjectIcon";
import {
  SELECTED_PROJECTS,
  EXPERIENCE,
  EARLIER_EXPERIENCE,
  CONTRIBUTIONS,
  TOOLS_AND_EXPERIMENTS,
  EARLIER_WORK,
  type DatedProject,
} from "@/lib/projects";
import { GithubCorner } from "@/my_components/githubCorner/githubForkIcon";
import { MainNavigationMenu } from "@/my_components/mainNavMenu";

const linkedinUrl = "https://www.linkedin.com/in/chiciuc/";
const contactEmail = "nicuchiciuc@gmail.com";
const socialProfiles = [
  {
    label: "GitHub",
    href: "https://github.com/nicu-chiciuc",
    Icon: IconBrandGithub,
  },
  { label: "LinkedIn", href: linkedinUrl, Icon: IconBrandLinkedin },
];

const textLink =
  "text-[#205bab]! underline decoration-blue-200 underline-offset-4 hover:decoration-current";
const smallLink =
  "inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 hover:text-blue-700 hover:underline underline-offset-4";
const dateStyle = "shrink-0 text-[13px] tabular-nums text-slate-500";

function Introduction() {
  return (
    <header className="pt-5 sm:pt-8">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h1 className="text-[30px] font-bold leading-tight tracking-[-0.045em] text-slate-950 sm:text-4xl">
            Nicu Chiciuc
          </h1>
          <span className="text-base text-slate-600">Software engineer</span>
        </div>
        <nav
          aria-label="Social profiles"
          className="-mr-2 flex self-start text-slate-700"
        >
          {socialProfiles.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-10 items-center justify-center rounded-lg hover:bg-slate-100 hover:text-blue-700"
            >
              <Icon aria-hidden="true" size={22} stroke={1.8} />
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[15px] leading-relaxed text-slate-700">
        <a
          href="https://x.com/NicuChiciuc"
          rel="noopener noreferrer"
          target="_blank"
          className={textLink}
        >
          I&apos;m most active on X.
        </a>
        <p>
          Hiring or have a project in mind?{" "}
          <a href={`mailto:${contactEmail}`} className={textLink}>
            {contactEmail}
          </a>
        </p>
      </div>
    </header>
  );
}

function Section({
  title,
  link,
  children,
}: {
  title: string;
  link?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-11 sm:mt-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="text-[20px] font-bold max-[365px]:text-[18px] tracking-tight text-slate-950 sm:text-2xl">
          {title}
        </h2>
        {link}
      </div>
      {children}
    </section>
  );
}

function SelectedProjects() {
  return (
    <ul className="grid gap-6 md:grid-cols-3 md:gap-6">
      {SELECTED_PROJECTS.map(
        ({ name, url, description, resource, artwork, background }) => {
          const Icon = resource.icon;
          return (
            <li
              key={name}
              className="relative grid grid-cols-[clamp(4rem,21vw,8rem)_1fr] grid-rows-[auto_1fr_auto] gap-x-3 sm:gap-x-4 md:flex md:flex-col"
            >
              <div
                aria-hidden="true"
                className={`relative row-span-3 grid aspect-square w-full place-items-center overflow-hidden rounded-xl md:aspect-[2/1] ${background}`}
              >
                <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(currentColor_0.7px,transparent_0.9px)] [background-size:12px_12px]" />
                <img
                  src={artwork}
                  alt=""
                  width="160"
                  height="140"
                  className="absolute inset-0 m-auto h-[86%] w-full object-contain"
                />
              </div>
              <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.02em] md:mt-3.5">
                <a
                  href={url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 after:absolute after:inset-0 hover:underline underline-offset-4 focus-visible:after:outline-2 focus-visible:after:outline-blue-600 focus-visible:after:outline-offset-4 focus-visible:after:rounded-xl"
                >
                  {name}
                  <IconArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="text-slate-500"
                  />
                </a>
              </h3>
              <p className="mt-1.5 mb-2 flex-1 text-[14px] leading-normal text-slate-600 md:mb-3">
                {description}
              </p>
              <a
                className={`relative min-h-6 w-fit ${smallLink}`}
                href={resource.url}
                title={resource.title}
                aria-label={`${name} ${resource.title ?? resource.label}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" size={16} stroke={1.8} />
                {resource.label}
              </a>
            </li>
          );
        },
      )}
    </ul>
  );
}

function ExperienceList({ items }: { items: typeof EXPERIENCE }) {
  return (
    <ul className="divide-y divide-slate-200">
      {items.map(({ title, years, summary }) => (
        <li
          key={title}
          className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-3.5 first:pt-0 sm:grid-cols-[21%_1fr_auto] sm:gap-x-6"
        >
          <h3 className="text-[15px] font-semibold text-slate-900">{title}</h3>
          <span className={`sm:order-last ${dateStyle}`}>{years}</span>
          <p className="col-span-full text-[14px] leading-normal text-slate-600 sm:col-span-1">
            {summary}
          </p>
        </li>
      ))}
    </ul>
  );
}

function DatedProjectList({ items }: { items: readonly DatedProject[] }) {
  return (
    <ul className="space-y-3 sm:space-y-2">
      {items.map(({ name, url, glyph, icon, description, year }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[20px_1fr_auto] items-center gap-x-2.5 gap-y-0.5 text-[14px] sm:grid-cols-[20px_calc(21%_-_1rem)_1fr_auto] sm:py-0.5"
          >
            <ProjectIcon glyph={glyph} icon={icon} size={18} />
            <span className="font-medium text-slate-900 underline-offset-4 group-hover:text-blue-700 group-hover:underline">
              {name}
            </span>
            <span className={`sm:order-last ${dateStyle}`}>{year}</span>
            <span className="col-span-2 col-start-2 text-slate-600 sm:col-auto">
              {description}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Experiments() {
  return (
    <ul className="grid gap-y-5 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-6">
      {TOOLS_AND_EXPERIMENTS.map(({ name, url, glyph, icon, description }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3.5"
          >
            <span className="mt-0.5 shrink-0">
              <ProjectIcon glyph={glyph} icon={icon} size={30} />
            </span>
            <div>
              <h3 className="flex items-center gap-1 text-[15px] font-semibold text-slate-900 group-hover:text-blue-700">
                {name}
                <IconArrowUpRight
                  aria-hidden="true"
                  size={14}
                  className="text-slate-400 group-hover:text-blue-700"
                />
              </h3>
              <p className="mt-0.5 text-[14px] text-slate-600">{description}</p>
            </div>
          </a>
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
      <main className="mx-auto w-full max-w-[944px] flex-1 px-5 pb-16 sm:px-8 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-blue-600">
        <Introduction />
        <Section title="Selected projects">
          <SelectedProjects />
        </Section>
        <Section
          title="Professional experience"
          link={
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={smallLink}
            >
              <IconBrandLinkedin aria-hidden="true" size={17} stroke={1.8} />
              <span className="max-[360px]:sr-only">
                <span className="max-[440px]:hidden">More on </span>LinkedIn
              </span>
            </a>
          }
        >
          <ExperienceList items={EXPERIENCE} />
          <details className="group border-t border-slate-200">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-slate-600 hover:text-blue-700 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-1 text-[14px] font-medium max-[360px]:text-[13px]">
                Earlier roles &amp; Olympiads
                <IconChevronDown
                  aria-hidden="true"
                  size={15}
                  className="group-open:rotate-180"
                />
              </span>
              <span className={dateStyle}>2011–2018</span>
            </summary>
            <ExperienceList items={EARLIER_EXPERIENCE} />
          </details>
        </Section>
        <Section title="Open source">
          <DatedProjectList items={CONTRIBUTIONS} />
        </Section>
        <Section
          title="Tools and experiments"
          link={
            <a
              href="https://www.youtube.com/@Nicu-Chiciuc"
              target="_blank"
              rel="noopener noreferrer"
              className={smallLink}
            >
              <IconBrandYoutube aria-hidden="true" size={17} stroke={1.8} />
              <span className="max-[360px]:sr-only">
                <span className="max-[440px]:hidden">Demos on </span>YouTube
              </span>
            </a>
          }
        >
          <Experiments />
        </Section>
        <Section title="Earlier work">
          <DatedProjectList items={EARLIER_WORK} />
        </Section>
      </main>
    </div>
  );
}

export const Route = createFileRoute("/")({ component: IndexPage });
