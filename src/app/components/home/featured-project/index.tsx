"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";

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
      "/images/projects/circlo/splash.png",
      "/images/projects/circlo/friends-map.png",
      "/images/projects/circlo/friends-panel.png",
      "/images/projects/circlo/profile.png",
      "/images/projects/circlo/notif.png",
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
      "/images/projects/prayer-time/mobile.png",
      "/images/projects/prayer-time/qibla.png",
      "/images/projects/prayer-time/notif.jpg",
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
      "/images/projects/kirim-satset/splash.png",
      "/images/projects/kirim-satset/upload.png",
      "/images/projects/kirim-satset/dark-mode.png",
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
      "/images/projects/run-track/logo.jpg",
      "/images/projects/run-track/home.png",
      "/images/projects/run-track/running.png",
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
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const touchStart = useRef<number | null>(null);

  const next = () => setActiveIndex((current) => (current + 1) % images.length);

  const previous = () =>
    setActiveIndex((current) => (current - 1 + images.length) % images.length);

  // Auto slide
  useEffect(() => {
    if (paused || lightboxOpen || images.length < 2) return;

    const timer = window.setInterval(next, 4000);
    return () => window.clearInterval(timer);
  }, [paused, lightboxOpen, images.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, images.length]);

  // Zoom follows cursor
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setZoomPosition({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <>
      <div
        className="w-full min-w-0 max-w-full space-y-4 overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;

          const difference =
            touchStart.current - event.changedTouches[0].clientX;

          if (Math.abs(difference) > 50) {
            difference > 0 ? next() : previous();
            setPaused(true);
          }

          touchStart.current = null;
        }}
      >
        {/* Main Carousel */}
        <div className="group relative aspect-video w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-muted">
          {images.map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
                index === activeIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <div
                className="absolute inset-0 cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
                onMouseMove={handleMouseMove}
              >
                <Image
                  src={image}
                  alt={`${title} screenshot ${index + 1}`}
                  fill
                  unoptimized
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 70vw"
                  style={{
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }}
                  className="object-contain transition-transform duration-200 ease-out md:group-hover:scale-[1.8]"
                />
              </div>
            </div>
          ))}

          {/* Navigation */}
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={previous}
            className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-primary shadow-sm transition hover:bg-card"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            aria-label="Next screenshot"
            onClick={next}
            className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-primary shadow-sm transition hover:bg-card"
          >
            <ArrowRight size={18} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show screenshot ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`size-2 rounded-full transition-all ${
                  activeIndex === index ? "w-5 bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Expand Hint */}
          <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1.5 text-xs text-primary-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            Click to expand
          </div>
        </div>

        {/* Thumbnails */}
        <div className="project-thumbnails flex w-full min-w-0 gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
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
                unoptimized
                sizes="96px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-6xl space-y-5"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between text-primary-foreground">
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-primary-foreground/60">
                  Screenshot {activeIndex + 1} of {images.length}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setLightboxOpen(false)}
                className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <X size={22} />
              </button>
            </div>

            {/* Large Image */}
            <div className="relative flex h-[65vh] items-center justify-center overflow-hidden rounded-xl bg-black/30 md:h-[75vh]">
              <Image
                src={images[activeIndex]}
                alt={`${title} screenshot ${activeIndex + 1}`}
                fill
                unoptimized
                priority
                sizes="100vw"
                className="object-contain"
              />

              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={previous}
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow transition hover:bg-white md:left-5"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                type="button"
                aria-label="Next screenshot"
                onClick={next}
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow transition hover:bg-white md:right-5"
              >
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Larger Thumbnails */}
            <div className="flex justify-center gap-3 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg border-2 transition md:w-36 ${
                    activeIndex === index
                      ? "border-white opacity-100"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${title} thumbnail ${index + 1}`}
                    fill
                    unoptimized
                    sizes="144px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const FeaturedProject = () => {
  return (
    <section id="projects" className="floating-orbs py-20 md:py-28">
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
              onMouseMove={(event) => {
                if (
                  !window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  return;

                const rect = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                const rotateX = -y * 5;
                const rotateY = x * 5;

                event.currentTarget.style.transition =
                  "transform 100ms ease-out";
                event.currentTarget.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transition =
                  "transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1)";
                event.currentTarget.style.transform =
                  "perspective(1200px) rotateX(0deg) rotateY(0deg)";
              }}
              className="grid items-center gap-10 rounded-3xl lg:grid-cols-[1.35fr_0.85fr] lg:gap-16"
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
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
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
