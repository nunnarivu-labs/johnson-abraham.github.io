import { getExperience, PROJECTS_HREF } from '../../utils.ts';
import { ArrowRight, Mail } from 'lucide-react';

export const Intro = () => (
  <section className="relative overflow-hidden border-b border-rule bg-canvas pt-36 pb-20 md:pt-48 md:pb-28">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_80%_10%,rgba(245,158,11,0.08),transparent_65%)]"
    />
    <div className="relative z-10 mx-auto max-w-6xl px-6">
      <div className="max-w-4xl">
        <h1 className="hero-fade-in max-w-4xl text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-6xl md:text-[4.25rem]">
          I build secure, scalable, and user-centric web applications.
        </h1>
        <p className="hero-fade-in hero-delay-1 mt-7 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-xl">
          {`With ${getExperience()} years of experience, I specialize in building
                frontend-heavy products with JavaScript, TypeScript, React, and
                modern UI architecture. I also bring full-stack depth from API,
                cloud, and backend systems when the product needs it.`}
        </p>
        <div className="hero-fade-in hero-delay-2 mt-10 flex flex-col gap-3.5 sm:flex-row">
          <a className="primary-button group" href={PROJECTS_HREF}>
            View My Work
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a className="secondary-button" href="#contact">
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
        </div>
      </div>
    </div>
  </section>
);
