import profilePhoto from '../../assets/profile-photo.jpg';

export const About = () => (
  <section
    id="about"
    className="border-y border-rule bg-canvas-alt py-20 md:py-28"
  >
    <div className="mx-auto max-w-6xl px-6">
      <div className="grid gap-12 md:grid-cols-12 md:items-start lg:gap-16">
        <div className="animate-on-scroll mx-auto w-full max-w-sm md:sticky md:top-28 md:col-span-5 md:mx-0 md:max-w-none lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-rule bg-surface p-2.5">
            <img
              src={profilePhoto}
              alt="Johnson Abraham"
              className="aspect-[4/5] w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>
        <div className="animate-on-scroll md:col-span-7 lg:col-span-7 lg:col-start-6">
          <p className="section-kicker">Profile</p>
          <h2 className="section-title mb-8">Engineering Approach</h2>
          <div className="max-w-2xl space-y-6 text-base leading-relaxed text-ink-secondary md:text-lg">
            <p className="text-lg font-medium leading-relaxed text-ink md:text-xl">
              I build software that is fast, scalable, and enjoyable to use. As
              a Staff Software Engineer, my strongest focus is frontend
              engineering: shaping responsive interfaces, designing maintainable
              React architecture, and turning complex workflows into clear user
              experiences.
            </p>
            <p>
              What truly excites me is solving puzzles with a big impact. I
              enjoy the challenge of taking a complex, slow, or inefficient
              system and, through architectural vision and practical coding,
              turning it into something simple, fast, and reliable. My proudest
              moments are when a solution not only resolves a customer’s problem
              but also makes life easier for my entire engineering team.
            </p>
            <p>
              My backend experience in Java, Spring, APIs, and cloud systems
              gives me the context to work across the stack, but my day-to-day
              craft is centered on JavaScript, TypeScript, React, performance,
              and product-quality UI delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
