import {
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
  EARLIER_ROLES,
  CONTRIBUTIONS,
  TOOLS_AND_EXPERIMENTS,
  EARLIER_WORK,
  type DatedProject,
  type Project,
} from "@/lib/projects";
import { GithubCorner } from "@/my_components/githubCorner/githubForkIcon";
import { MainNavigationMenu } from "@/my_components/mainNavMenu";

const inlineLinkClassName =
  "text-gray-900 underline decoration-gray-300 underline-offset-[3px] hover:decoration-gray-900";
const sectionLinkClassName =
  "inline-flex items-center gap-1.5 text-[13px] text-gray-600 hover:text-gray-900 hover:underline underline-offset-[3px]";
const linkedinUrl = "https://www.linkedin.com/in/chiciuc/";
const contactEmail = "nicuchiciuc@gmail.com";

const socialProfiles = [
  {
    label: "GitHub",
    href: "https://github.com/nicu-chiciuc",
    Icon: IconBrandGithub,
  },
  {
    label: "LinkedIn",
    href: linkedinUrl,
    Icon: IconBrandLinkedin,
  },
];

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
    <section className="mt-9">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="m-0 text-[13px] font-semibold tracking-[0.01em] text-gray-900">
          {title}
        </h2>
        {link}
      </div>
      {children}
    </section>
  );
}

function ProjectList({
  items,
  featured = false,
}: {
  items: readonly Project[];
  featured?: boolean;
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-4 p-0">
      {items.map((project) => (
        <li key={project.name} className="flex items-start gap-3">
          <span className="mt-[3px] flex shrink-0 items-center">
            <ProjectIcon
              glyph={project.glyph}
              icon={project.icon}
              size={featured ? 24 : 20}
            />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <a
                href={project.url}
                rel="noopener noreferrer"
                target="_blank"
                className={`font-semibold ${featured ? "text-[17px]" : "text-[15px]"} ${inlineLinkClassName}`}
              >
                {project.name}
              </a>
              {project.host && (
                <span className="text-[13px] text-gray-500">
                  {project.host}
                </span>
              )}
              {project.resource && (
                <a
                  href={project.resource.url}
                  aria-label={`${project.name} ${project.resource.label.toLowerCase()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-[13px] text-gray-600 underline decoration-gray-300 underline-offset-[3px] hover:decoration-gray-900"
                >
                  {project.resource.label}
                </a>
              )}
            </div>
            <p className="mt-0.5 mb-0 text-[14px] leading-snug text-gray-600">
              {project.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function DatedProjectList({ items }: { items: readonly DatedProject[] }) {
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
              <span className="text-gray-500"> — {item.description}</span>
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

function RoleList({ roles }: { roles: typeof EXPERIENCE }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {roles.map(({ company, years, summary }) => (
        <li key={company}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-semibold text-gray-900">
              {company}
            </h3>
            <span className="shrink-0 text-[13px] tabular-nums text-gray-500">
              {years}
            </span>
          </div>
          <p className="mt-0.5 mb-0 text-[14px] leading-snug text-gray-600">
            {summary}
          </p>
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
        <header className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="text-xl font-semibold tracking-tight text-gray-950">
              Nicu Chiciuc
            </h1>
            <span className="text-sm text-gray-500">Software engineer</span>
          </div>
          <div className="col-span-2 space-y-1 text-[15px] leading-relaxed text-gray-800">
            <a
              href="https://x.com/NicuChiciuc"
              rel="noopener noreferrer"
              target="_blank"
              className={`inline-block ${inlineLinkClassName}`}
            >
              I&apos;m most active on X.
            </a>
            <p>
              Hiring or have a project in mind?{" "}
              <a
                href={`mailto:${contactEmail}`}
                className={inlineLinkClassName}
              >
                {contactEmail}
              </a>
            </p>
          </div>
          <nav
            aria-label="Social profiles"
            className="-mx-2 col-start-2 row-start-1 flex items-center gap-1 text-gray-600"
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

        <Section title="Selected projects">
          <ProjectList items={SELECTED_PROJECTS} featured />
        </Section>
        <Section
          title="Professional experience"
          link={
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={sectionLinkClassName}
            >
              <IconBrandLinkedin aria-hidden="true" size={17} stroke={1.8} />
              <span>
                <span className="max-[360px]:hidden">More on </span>LinkedIn
              </span>
            </a>
          }
        >
          <RoleList roles={EXPERIENCE} />
          <details className="group mt-1.5">
            <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-3 text-gray-600 hover:text-gray-900 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-1 text-[14px] font-medium">
                Earlier roles
                <IconChevronDown
                  aria-hidden="true"
                  size={15}
                  className="group-open:rotate-180"
                />
              </span>
              <span className="text-[13px] tabular-nums text-gray-500">
                2013–2018
              </span>
            </summary>
            <RoleList roles={EARLIER_ROLES} />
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
              className={sectionLinkClassName}
            >
              <IconBrandYoutube aria-hidden="true" size={17} stroke={1.8} />
              Demos on YouTube
            </a>
          }
        >
          <ProjectList items={TOOLS_AND_EXPERIMENTS} />
        </Section>
        <Section title="Earlier work">
          <DatedProjectList items={EARLIER_WORK} />
          <p className="mt-5 text-[14px] leading-snug text-gray-600">
            In 2011, I represented Moldova at the International Olympiad in
            Informatics.
          </p>
        </Section>
      </main>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: IndexPage,
});
