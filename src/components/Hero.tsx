import { profile } from "../data";

const pill =
  "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200";

/** Monogram avatar styled as an IC chip package — the site's signature mark. */
function ChipMonogram() {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div className="relative inline-flex" aria-hidden="true">
      {/* chip pins */}
      <span className="absolute -left-2 top-6 h-0.5 w-2 bg-accent/50" />
      <span className="absolute -left-2 bottom-6 h-0.5 w-2 bg-accent/50" />
      <span className="absolute -right-2 top-6 h-0.5 w-2 bg-accent/50" />
      <span className="absolute -right-2 bottom-6 h-0.5 w-2 bg-accent/50" />
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/40 bg-surface font-display text-2xl font-semibold tracking-widest text-accent shadow-[0_0_44px_-4px_rgba(34,211,238,0.45)]">
        {initials}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <header className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-48 left-1/2 h-[30rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-24">
        <ChipMonogram />

        <h1 className="mt-10 font-display text-[clamp(3rem,8vw,5rem)] font-bold leading-[1.02] tracking-tight text-body">
          {profile.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {profile.tagline}
        </p>

        <p className="mt-4 flex items-center gap-2.5 text-sm text-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={`${pill} border-body/15 bg-surface text-body hover:border-accent/60 hover:text-accent`}
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className={`${pill} border-body/15 bg-surface text-body hover:border-accent/60 hover:text-accent`}
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className={`${pill} border-accent/50 bg-accent/10 text-accent hover:bg-accent/20`}
          >
            Email me
          </a>
        </div>
      </div>

      <a
        href="#experience"
        aria-label="Scroll to experience"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-accent"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="motion-safe:animate-pulse"
        >
          <path
            d="M4 8l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </header>
  );
}
