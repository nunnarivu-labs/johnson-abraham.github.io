import { Code, Database, Layers, type LucideIcon } from 'lucide-react';

interface Skill {
  icon: LucideIcon;
  title: string;
  description: string;
}

const skills: Skill[] = [
  {
    icon: Layers,
    title: 'Frontend Engineering',
    description:
      'JavaScript, TypeScript, React, Next.js, TanStack Libraries, React Router, Redux, Recoil, Jotai, MUI, Tailwind CSS, Shadcn, Jest, Testing Library',
  },
  {
    icon: Code,
    title: 'API & Backend Depth',
    description:
      'Node.js, Serverless Architecture, API Development, Drizzle ORM, Java, Spring, Spring Boot',
  },
  {
    icon: Database,
    title: 'Cloud, Databases & Tools',
    description:
      'GCP, Firebase, Google Cloud Functions, GitHub Actions (CI/CD), Docker, PostgreSQL, Convex, Git, Clerk, Netlify',
  },
];

const SkillRow = ({ icon: Icon, title, description }: Skill) => {
  const items = description.split(', ');

  return (
    <div className="animate-on-scroll grid gap-6 border-b border-rule py-8 md:grid-cols-12 md:items-start md:gap-8 md:py-10">
      <div className="flex items-center gap-4 md:col-span-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rule bg-surface text-accent">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2.5 md:col-span-8">
        {items.map((item) => (
          <span key={item} className="skill-tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Skills = () => (
  <section id="skills" className="bg-canvas py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <div className="animate-on-scroll mb-14 max-w-3xl">
        <p className="section-kicker">Capabilities</p>
        <h2 className="section-title">My Technical Skills</h2>
        <p className="section-copy">
          My work is strongest on the JavaScript, TypeScript, and React side,
          with enough backend and cloud depth to ship complete product
          experiences.
        </p>
      </div>
      <div className="border-t border-rule">
        {skills.map((skill) => (
          <SkillRow key={skill.title} {...skill} />
        ))}
      </div>
    </div>
  </section>
);
