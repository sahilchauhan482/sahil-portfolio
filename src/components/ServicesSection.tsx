import { services } from '@/lib/data';
import Reveal from './Reveal';

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-accent-cyan">
              Freelance &amp; Engineering Services
            </p>
            <h2 id="services-heading" className="font-display text-3xl font-bold sm:text-4xl">
              How I Can Help You Ship
            </h2>
            <p className="mt-3 max-w-2xl text-ink-muted">
              Available as an independent freelance developer in Mohali, Zirakpur, Chandigarh, Panchkula &amp; Punjab (and remotely worldwide) for custom websites, AI automation, Technical SEO, and enterprise .NET / Angular / React builds.
            </p>
          </div>
          <a
            href="/services"
            className="rounded-full border border-accent-cyan/40 px-5 py-2.5 text-sm font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/10"
          >
            All Services →
          </a>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <Reveal key={service.slug} as="article">
            <a
              href={`/services/${service.slug}`}
              className="glass group flex h-full flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                {service.subtitle}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink transition-colors group-hover:text-accent-cyan">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                {service.tagline}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {service.stack.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-ink-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <span className="font-mono text-xs text-accent-cyan">Explore →</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
