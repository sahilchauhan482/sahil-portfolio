import { site } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section flex flex-col items-center justify-between gap-4 !py-8 text-sm text-ink-faint sm:flex-row">
        <p>
          © {new Date().getFullYear()} SahilTech ({site.name}). Built with Astro &amp; Three.js.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a href="/services" className="transition-colors hover:text-ink">
            Services
          </a>
          <a href="/#projects" className="transition-colors hover:text-ink">
            Case Studies
          </a>
          <a href="/#faq" className="transition-colors hover:text-ink">
            FAQ
          </a>
          <span>Designed &amp; coded in {site.location.split(',')[0]}.</span>
        </div>
      </div>
    </footer>
  );
}
