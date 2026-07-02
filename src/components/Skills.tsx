import { skills } from "../data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-5xl px-6 py-24">
      <Reveal>
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-body sm:text-4xl">
            Skills
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.label} delay={(i % 2) * 80}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {group.label}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-body/10 bg-surface px-3.5 py-1.5 text-sm text-body"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
