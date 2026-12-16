'use client';

import { useReducedMotion } from 'framer-motion';
import { site, stats } from '../lib/data';
import { useState, useEffect } from 'react';
import Hero3D from './Hero3D';

export default function Hero() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const firstName = site.name.split(' ')[0];
  const lastName = site.name.split(' ').slice(1).join(' ');

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* 3D layer (client-only to prevent SSR/WebGL errors and zero CLS) */}
      <div className="absolute inset-0 opacity-90" aria-hidden="true">
        {mounted && !reduce && <Hero3D />}
      </div>

      {/* Readability gradient over the 3D */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-base/40 via-base/10 to-base"
        aria-hidden="true"
      />

      <div className="section relative z-10 w-full">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-ink-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
          </span>
          <span>
            Available for freelance &amp; software projects · <strong className="font-medium text-ink">{site.brand}</strong> · {site.location}
          </span>
        </p>

        <h1
          id="hero-heading"
          className="font-display text-[clamp(2.75rem,9vw,7rem)] font-bold leading-[0.95] tracking-tight"
        >
          <span className="inline-block">{firstName}</span>
          <br />
          <span className="inline-block text-gradient">{lastName}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-ink-muted sm:text-xl">
          <span className="text-ink font-medium">
            Freelance Website, AI &amp; {site.role} ({site.brand}).
          </span>{' '}
          {site.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet px-7 py-3.5 font-medium text-base transition-transform hover:scale-[1.03]"
          >
            <span className="relative z-10 text-base font-semibold text-[#05060a]">
              View my work
            </span>
          </a>
          <a
            href="/services"
            className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            Services
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            Get in touch
          </a>
        </div>

        {/* Stats */}
        <dl className="mt-16 flex flex-wrap gap-x-10 gap-y-6">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl font-bold text-ink sm:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm text-ink-faint">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-accent-cyan" />
        </div>
      </div>
    </section>
  );
}
