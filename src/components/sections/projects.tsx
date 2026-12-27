import ishtarLogo from '../../assets/ishtar-logo.webp';
import slateLogo from '../../assets/slate-logo.webp';
import dailyLedgerLogo from '../../assets/the-daily-ledger-logo.webp';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  logo: string;
  logoAlt: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
}

const projects: Project[] = [
  {
    logo: ishtarLogo,
    logoAlt: 'Ishtar Logo',
    title: 'Ishtar: AI Chat Application',
    description:
      'A full-stack, multimodal AI chat application that analyzes images, queries PDFs, and generates images using Google Gemini, featuring a secure serverless backend with a production-grade rate-limiting system.',
    tags: [
      'React',
      'Firebase',
      'Tanstack (Router, Query, Virtual)',
      'Google Gemini',
      'MUI',
      'CI/CD',
    ],
    githubUrl: 'https://github.com/nunnarivu-labs/ishtar',
  },
  {
    logo: slateLogo,
    logoAlt: 'Slate Logo',
    title: 'Slate: Note-Taking App',
    description:
      'A modern note-taking app inspired by Google Keep, built with a real-time database for seamless syncing, rich Markdown support, and a flexible tag-based organization system.',
    tags: [
      'React',
      'Convex',
      'Clerk',
      'Tailwind CSS',
      'Google Gemini',
      'Netlify',
      'Tanstack (Start, Router)',
    ],
    githubUrl: 'https://github.com/nunnarivu-labs/slate-web',
  },
  {
    logo: dailyLedgerLogo,
    logoAlt: 'The Daily Ledger Logo',
    title: 'The Daily Ledger: High-Performance Analytics Dashboard',
    description:
      'A high-performance, full-stack business intelligence dashboard for an e-commerce store, built to handle massive datasets with a real-time interface and advanced data visualization.',
    tags: [
      'Next.js',
      'React',
      'Shadcn/ui',
      'PostgreSQL',
      'Tailwind CSS',
      'Drizzle ORM',
      'Netlify',
      'Tanstack (Query, Table, Virtual)',
    ],
    githubUrl: 'https://github.com/nunnarivu-labs/the-daily-ledger',
  },
];

interface ProjectCardProps extends Project {
  featured?: boolean;
}

const ProjectCard = ({
  logo,
  logoAlt,
  title,
  description,
  tags,
  githubUrl,
  featured = false,
}: ProjectCardProps) => {
  const [name, subtitle] = title.split(': ');

  if (featured) {
    return (
      <article className="project-card animate-on-scroll md:col-span-2">
        <div className="p-8 md:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <img
              src={logo}
              alt={logoAlt}
              className="h-14 w-14 rounded-xl border border-rule-strong object-cover"
              loading="lazy"
            />
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} on GitHub`}
              className="icon-action-button"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-10">
            <div className="md:col-span-5">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                {name}
              </p>
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.025em] text-ink md:text-4xl">
                {subtitle ?? title}
              </h3>
            </div>
            <div className="md:col-span-7">
              <p className="text-base leading-relaxed text-ink-secondary md:text-lg">
                {description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2 border-t border-rule pt-6">
                {tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="project-card animate-on-scroll">
      <div className="flex grow flex-col p-8">
        <div className="mb-7 flex items-start justify-between gap-4">
          <img
            src={logo}
            alt={logoAlt}
            className="h-14 w-14 rounded-xl border border-rule-strong object-cover"
            loading="lazy"
          />
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} on GitHub`}
            className="icon-action-button"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {name}
        </p>
        <h3 className="mb-3 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink">
          {subtitle ?? title}
        </h3>
        <p className="mb-8 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 border-t border-rule pt-6">
          {tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export const Projects = () => (
  <section id="projects" className="bg-canvas py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <div className="animate-on-scroll mb-14 max-w-3xl">
        <p className="section-kicker">Selected builds</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-copy">
          A selection of my personal projects that showcase my skills in
          building full-stack applications from concept to deployment.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            {...project}
            featured={index === 0}
          />
        ))}
      </div>
    </div>
  </section>
);
