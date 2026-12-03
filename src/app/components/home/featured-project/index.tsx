"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Circlo",
    subtitle: "Real-Time Location Sharing",
    category: "Web Application",
    description:
      "A real-time location sharing app inspired by Zenly and Find My. Users can connect with friends through invite codes and see their live locations on an interactive map.",
    images: [
      "/images/projects/circlo/login.png",
      "/images/projects/circlo/friends-map.png",
      "/images/projects/circlo/friends-panel.png",
      "/images/projects/circlo/profile.png",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "MapLibre",
      "Tailwind CSS",
    ],
    features: [
      "Real-time location sharing",
      "Friends system with invite codes",
      "Interactive map and last-seen status",
      "Supabase Row Level Security",
    ],
    liveUrl: "https://circlo-rouge.vercel.app/",
    githubUrl: "https://github.com/dyalamuhammad/circlo.git",
  },
  {
    id: 2,
    title: "Prayer Time",
    subtitle: "Location-Based Prayer Schedule",
    category: "Web Application",
    description:
      "A location-based prayer schedule website that automatically detects the user's city and displays daily prayer times. Integrated with OpenStreetMap geolocation and background task infrastructure.",
    images: [
      "/images/projects/prayer-time/dashboard.png",
      "/images/projects/prayer-time/schedule.png",
      "/images/projects/prayer-time/location.png",
    ],
    technologies: ["Next.js", "TypeScript", "Redis", "QStash", "OpenStreetMap"],
    features: [
      "Automatic location detection",
      "Daily prayer schedules",
      "Reverse geocoding integration",
      "Scheduled background tasks",
    ],
    liveUrl: "https://jadwal-shalat-app.vercel.app/",
    githubUrl: "https://github.com/dyalamuhammad/jadwal-shalat-app.git",
  },
  {
    id: 3,
    title: "Kirim Satset",
    subtitle: "Fast File Sharing Platform",
    category: "Web Application",
    description:
      "A fast file-sharing platform that lets users upload files and instantly generate shareable links and QR codes. Includes password-protected sharing for additional privacy.",
    images: [
      "/images/projects/kirim-satset/upload.png",
      "/images/projects/kirim-satset/qr-code.png",
      "/images/projects/kirim-satset/download.png",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    features: [
      "Instant file upload and sharing",
      "Shareable links and QR codes",
      "Password-protected file access",
      "Responsive user interface",
    ],
    liveUrl: "https://kirim-satset-app.vercel.app/",
    githubUrl: "https://github.com/dyalamuhammad/kirim-satset-app.git",
  },
  {
    id: 4,
    title: "Run Track",
    subtitle: "Running Activity Tracker",
    category: "Web Application",
    description:
      "A running activity tracker that helps users record distance, duration, and pace, then monitor their running history and progress through a responsive dashboard.",
    images: [
      "/images/projects/run-track/dashboard.png",
      "/images/projects/run-track/activity.png",
      "/images/projects/run-track/history.png",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    features: [
      "Running activity logging",
      "Distance, duration, and pace calculation",
      "Activity history",
      "Progress monitoring dashboard",
    ],
    liveUrl: "https://pelari-kalcer-app.vercel.app/",
    githubUrl: "https://github.com/dyalamuhammad/pelari-kalcer-app.git",
  },
];

function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  const next = () => setActiveIndex((current) => (current + 1) % images.length);

  const previous = () =>
    setActiveIndex((current) => (current - 1 + images.length) % images.length);

  useEffect(() => {
    if (paused || images.length < 2) return;

    const timer = window.setInterval(next, 4000);
    return () => window.clearInterval(timer);
  }, [paused, images.length]);

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const difference = touchStart.current - event.changedTouches[0].clientX;
        if (Math.abs(difference) > 50) {
          difference > 0 ? next() : previous();
          setPaused(true);
        }
        touchStart.current = null;
      }}
    >
      <div className="group relative aspect-video overflow-hidden rounded-2xl border border-border bg-muted">
        {images.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === activeIndex
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={image}
              alt={`${title} screenshot ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 70vw"
              className="object-contain"
            />
          </div>
        ))}

        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => {
            previous();
            setPaused(true);
          }}
          className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-primary shadow-sm transition hover:bg-white"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => {
            next();
            setPaused(true);
          }}
          className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-primary shadow-sm transition hover:bg-white"
        >
          <ArrowRight size={18} />
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show screenshot ${index + 1}`}
              onClick={() => {
                setActiveIndex(index);
                setPaused(true);
              }}
              className={`size-2 rounded-full transition-all ${
                activeIndex === index ? "w-5 bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => {
              setActiveIndex(index);
              setPaused(true);
            }}
            className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition ${
              activeIndex === index
                ? "border-primary"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${index + 1}`}
              fill
              sizes="96px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

const FeaturedProject = () => {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container">
        <div className="mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
            Featured Projects
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
            Selected works that turn ideas into reality.
          </h2>
          <p className="mt-4 max-w-2xl text-secondary">
            A collection of web applications and digital solutions I've built.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-16"
            >
              <ProjectGallery images={project.images} title={project.title} />

              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-secondary">
                    {String(index + 1).padStart(2, "0")} / 04 ·{" "}
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-secondary md:text-base">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 text-sm font-semibold">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 text-sm font-semibold">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-secondary"
                      >
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition hover:bg-primary/85"
                  >
                    Live Demo <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-primary transition hover:bg-muted"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
