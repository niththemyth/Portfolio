import { projects, type Project } from "../data";
import Reveal from "./Reveal";

const base = import.meta.env.BASE_URL;

const footerLink =
  "inline-flex items-center rounded-full border border-body/15 px-4 py-1.5 text-sm font-medium text-body transition-colors duration-200 hover:border-accent/60 hover:text-accent";

function projectLinks(project: Project): { label: string; url: string }[] {
  const links: { label: string; url: string }[] = [];
  if (project.liveUrl) links.push({ label: "Live Demo →", url: project.liveUrl });
  if (project.repoUrl) links.push({ label: "GitHub →", url: project.repoUrl });
  if (links.length === 0) links.push({ label: project.linkLabel, url: project.linkUrl });
  return links;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-body/10 bg-surface transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_16px_48px_-16px_rgba(34,211,238,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <a
        href={project.linkUrl}
        target="_blank"
        rel="noreferrer"
        className="block aspect-[16/10] overflow-hidden border-b border-body/10"
      >
        <img
          src={base + project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </a>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-body">
          <a
            href={project.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </a>
        </h3>
        <p className="mt-1.5 text-xs uppercase tracking-wider text-muted">{project.dates}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-accent/25 bg-accent/5 px-2.5 py-0.5 text-xs text-accent"
            >
              {tech}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[15px] leading-relaxed text-body">{project.description}</p>

        {project.bullets.length > 0 && (
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span
                  className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent/60"
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {projectLinks(project).map((link) => (
            <a
              key={`${link.label}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={footerLink}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-24">
      <Reveal>
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-body sm:text-4xl">
            Projects
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 80} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
