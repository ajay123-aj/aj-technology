const TECH = ["Next.js", "React", "Node.js", "NestJS", "Docker", "PostgreSQL", "MongoDB", "Redis", "Nginx", "Let's Encrypt", "Cloudflare", "GitHub", "GitLab", "WhatsApp", "ESP32 IoT", "AI"];

export default function TechMarquee() {
  return (
    <section aria-label="Technologies we work with" className="relative border-y border-fg/10 bg-card/30 py-6">
      <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
        Built on and integrated with modern technology
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused]">
          {[...TECH, ...TECH].map((t, i) => (
            <li key={i} aria-hidden={i >= TECH.length} className="whitespace-nowrap font-display text-lg font-semibold text-fg/40 transition hover:text-fg">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
