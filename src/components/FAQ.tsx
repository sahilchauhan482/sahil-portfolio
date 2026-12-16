import { faqs } from '@/lib/data';
import Reveal from './Reveal';

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section">
      <Reveal>
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-accent-cyan">
          Frequently Asked Questions
        </p>
        <h2 id="faq-heading" className="font-display text-3xl font-bold sm:text-4xl">
          About Sahil Chauhan &amp; SahilTech
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Quick answers covering technical expertise, full-stack engineering background, and project collaboration.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {faqs.map((item) => (
          <Reveal key={item.question} as="article">
            <div className="glass h-full rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.question}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.answer}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
