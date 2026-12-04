"use client";

import Image from "next/image";

const technologies = [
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

export default function TechMarquee() {
  return (
    <div className="relative mt-10 overflow-hidden">
      <div className="tech-marquee flex w-max gap-12">
        {[...technologies, ...technologies].map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex shrink-0 items-center gap-3 opacity-60 transition-all duration-300 hover:opacity-100"
          >
            <Image
              src={tech.icon}
              alt={tech.name}
              width={28}
              height={28}
              className="size-7 object-contain dark:invert"
            />
            <span className="text-sm font-medium text-foreground">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
