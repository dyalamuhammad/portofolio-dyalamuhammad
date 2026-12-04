import Image from "next/image";

const techStack = [
  { name: "Laravel", icon: "/images/tech-stack/laravel.svg" },
  { name: "React", icon: "/images/tech-stack/react.svg" },
  { name: "Next.js", icon: "/images/tech-stack/nextjs.svg" },
  { name: "TypeScript", icon: "/images/tech-stack/typescript.svg" },
  { name: "JavaScript", icon: "/images/tech-stack/javascript.svg" },
  { name: "Go", icon: "/images/tech-stack/go.svg" },
  { name: "PostgreSQL", icon: "/images/tech-stack/postgresql.svg" },
  { name: "MySQL", icon: "/images/tech-stack/mysql.svg" },
  { name: "Tailwind CSS", icon: "/images/tech-stack/tailwind.svg" },
  { name: "Git", icon: "/images/tech-stack/git.svg" },
];

const AboutMe = () => {
  return (
    <section id="about" className="floating-orbs bg-muted/40 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
              About Me
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
              Turning ideas into practical digital solutions.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Introduction */}
            <div className="space-y-8">
              <p className="text-base leading-relaxed text-secondary md:text-lg">
                I'm Dyala, a Full Stack Developer with around 3 years of
                experience building web applications, SaaS platforms, and
                internal business systems. I enjoy working across the stack,
                from designing user interfaces to developing reliable backend
                systems and APIs.
              </p>

              {/* Developer Snapshot */}
              <div>
                <h3 className="mb-5 text-lg font-semibold">
                  Developer Snapshot
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-2xl font-semibold text-primary">3+</p>
                    <p className="mt-1 text-sm text-secondary">
                      Years of Experience
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-2xl font-semibold text-primary">
                      Full Stack
                    </p>
                    <p className="mt-1 text-sm text-secondary">
                      Development Focus
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-2xl font-semibold text-primary">SaaS</p>
                    <p className="mt-1 text-sm text-secondary">
                      Application Experience
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-2xl font-semibold text-primary">
                      End-to-End
                    </p>
                    <p className="mt-1 text-sm text-secondary">
                      Development Approach
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                Technologies I Work With
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-sm"
                  >
                    <Image
                      src={tech.icon}
                      alt={tech.name}
                      width={28}
                      height={28}
                      className="size-7 object-contain"
                    />
                    <span className="text-sm font-medium text-primary">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
