import { experience } from "../data";
import Reveal from "./Reveal";

const base = import.meta.env.BASE_URL;

export default function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-5xl px-6 py-24">
      <Reveal>
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-body sm:text-4xl">
            Experience
          </h2>
        </div>
      </Reveal>

      <ol className="relative">
        {/* signal-trace timeline */}
        {/* left-[6.5px] centers the 1px line under the 14px (h-3.5) dot: (14/2) - 0.5 */}
        <span
          className="absolute bottom-12 left-[6.5px] top-3 w-px bg-linear-to-b from-accent/60 via-accent/20 to-transparent"
          aria-hidden="true"
        />

        {experience.map((job, i) => (
          <li key={`${job.company}-${job.dates}`} className="relative pb-14 pl-10 last:pb-0 sm:pl-12">
            <span
              className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg shadow-[0_0_12px_rgba(34,211,238,0.55)]"
              aria-hidden="true"
            />
            <Reveal delay={i * 60}>
              <div className="flex items-start gap-4 sm:gap-5">
                <img
                  src={base + job.logo}
                  alt={`${job.company} logo`}
                  width="56"
                  height="56"
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-xl border border-body/10 bg-surface object-contain p-2"
                />
                <div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-body sm:text-xl">
                    {job.role}
                  </h3>
                  <p className="mt-1">
                    <a
                      href={job.companyLinkedIn}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent transition-colors hover:underline"
                    >
                      {job.company}
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {job.dates} · {job.location}
                  </p>
                </div>
              </div>

              {job.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent/60"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
