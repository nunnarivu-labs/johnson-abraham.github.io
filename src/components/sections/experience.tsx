import { type ReactNode } from 'react';

interface ExperienceItem {
  duration: string;
  designation: string;
  company: string;
  location: string;
  content: ReactNode;
}

const bulletItemClass =
  'relative pl-5 before:absolute before:left-0 before:top-[0.68em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/85';

const AnthologyContent = () => (
  <>
    <p className="mb-5 leading-relaxed text-ink-secondary">
      As a Staff Engineer and Tech Lead, my role was to tackle the company's
      most complex technical challenges, lead project delivery, and elevate the
      engineering standards of the India-based teams. I focused on architecting
      for performance, driving technical strategy, and mentoring the next
      generation of engineers.
    </p>
    <ul className="space-y-3 leading-relaxed text-ink-secondary">
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Architected a novel sparse-loading data strategy
        </strong>{' '}
        that solved a critical customer issue by cutting load time from over 10
        minutes to under 2 seconds, a pattern that was later adopted across the
        application.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Led the strategic adoption of AI
        </strong>
        , designing and prototyping an automated translation pipeline to replace
        a costly third-party vendor and significantly reduce engineering
        overhead.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Served as a key technical advisor and top code reviewer
        </strong>
        &nbsp;for the India engineering organization, mentoring teams on
        performance, UX, and architectural best practices.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Consistently shipped high-priority features on schedule
        </strong>
        , taking full ownership of the project lifecycle from technical planning
        and estimation to final delivery.
      </li>
    </ul>
  </>
);

const DevRevContent = () => (
  <p className="leading-relaxed text-ink-secondary">
    Joined DevRev on the DevExt team as a Member of Technical Staff.
  </p>
);

const FullCreativeContent = () => (
  <>
    <p className="mb-5 leading-relaxed text-ink-secondary">
      Joining as a Software Engineer, I quickly grew to take on significant
      architectural challenges. My focus was on modernizing the backend,
      improving team processes, and driving the adoption of new technologies to
      increase efficiency and code quality. This role is where I built the
      foundation for my career as a technical leader.
    </p>
    <ul className="space-y-3 leading-relaxed text-ink-secondary">
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Reduced time-to-market for new brands by over 95%
        </strong>{' '}
        (from 2 weeks to less than a day) by re-architecting the backend with a
        scalable, configuration-driven design.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Built a zero-boilerplate caching layer with Spring AOP
        </strong>
        &nbsp;that automated caching for all GET APIs, saving countless hours of
        redundant work for the development team.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Led the company-wide push for better unit testing
        </strong>
        , establishing new standards and running workshops that created a
        culture of quality and significantly reduced bugs in production.
      </li>
      <li className={bulletItemClass}>
        <strong className="font-semibold text-ink">
          Pioneered the adoption of modern Java 8 features
        </strong>{' '}
        and championed the team's transition to React, quickly mastering the new
        stack to deliver a production-ready feature in under two weeks.
      </li>
    </ul>
  </>
);

const experiences: ExperienceItem[] = [
  {
    duration: 'FEBRUARY 2026 - PRESENT',
    designation: 'Member of Technical Staff',
    company: 'DevRev',
    location: 'Chennai, India',
    content: <DevRevContent />,
  },
  {
    duration: 'AUGUST 2021 - FEBRUARY 2026',
    designation: 'Staff Software Engineer',
    company: 'Anthology',
    location: 'Chennai, India',
    content: <AnthologyContent />,
  },
  {
    duration: 'JUNE 2017 - JULY 2021',
    designation: 'Software Engineer',
    company: 'FULL Creative',
    location: 'Chennai, India',
    content: <FullCreativeContent />,
  },
];

const ExperienceEntry = ({
  duration,
  designation,
  company,
  location,
  content,
}: ExperienceItem) => (
  <article className="animate-on-scroll grid gap-4 border-b border-rule py-10 md:grid-cols-12 md:gap-8 md:py-12">
    <div className="md:col-span-4">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        {duration}
      </p>
      <p className="mt-2.5 text-base">
        <span className="font-semibold text-ink">{company}</span>
        <span className="text-ink-muted"> — {location}</span>
      </p>
    </div>
    <div className="md:col-span-8">
      <h3 className="mb-4 text-2xl font-bold tracking-[-0.025em] text-ink md:text-3xl">
        {designation}
      </h3>
      {content}
    </div>
  </article>
);

export const Experience = () => (
  <section
    id="experience"
    className="border-t border-rule bg-canvas-alt py-20 md:py-28"
  >
    <div className="mx-auto max-w-6xl px-6">
      <div className="animate-on-scroll mb-14 max-w-3xl">
        <p className="section-kicker">Career</p>
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-copy">
          I've had the privilege of contributing to great teams and building
          enterprise-level software.
        </p>
      </div>
      <div className="border-t border-rule">
        {experiences.map((experience) => (
          <ExperienceEntry key={experience.company} {...experience} />
        ))}
      </div>
    </div>
  </section>
);
