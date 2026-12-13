import Image from "next/image";
import type { Profile, TechItem } from "@/lib/portfolio";
import { mediaUrl } from "@/lib/media";

const AboutMe = ({ profile, tech }: { profile: Profile; tech: TechItem[] }) => {
  return (
    <section id="about" className="floating-orbs bg-muted/40 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
              About Me
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
              {profile.about_title}
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Introduction */}
            <div className="space-y-8">
              <p className="text-base leading-relaxed text-secondary md:text-lg">
                {profile.about_text}
              </p>

              {/* Developer Snapshot */}
              <div>
                <h3 className="mb-5 text-lg font-semibold">
                  Developer Snapshot
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {profile.snapshots.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-border bg-card p-4"
                    >
                      <p className="text-2xl font-semibold text-primary">
                        {s.value}
                      </p>
                      <p className="mt-1 text-sm text-secondary">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                Technologies I Work With
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {tech.map((t) => (
                  <div
                    key={t.name}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-sm"
                  >
                    <Image
                      src={mediaUrl(t.icon_path)}
                      alt={t.name}
                      width={28}
                      height={28}
                      className="size-7 object-contain"
                    />
                    <span className="text-sm font-medium text-primary">
                      {t.name}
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
