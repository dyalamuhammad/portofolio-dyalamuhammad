"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Github,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";
import type { Project } from "@/lib/portfolio";
import { mediaUrl } from "@/lib/media";
import { SEGMENTS } from "@/lib/segments";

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
        <div className="group relative aspect-video w-full min-w-0 overflow-hidden rounded-2xl">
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
                data-track="gallery"
                data-label={title}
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
          <div className="absolute bottom-4 left-1/2 hidden md:flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur">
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
          <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-foreground/40 px-3 py-1.5 text-xs text-primary-foreground backdrop-blur transition-opacity">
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

      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md md:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="w-full max-w-6xl space-y-5"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between text-white">
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="text-sm text-white/60">
                    Screenshot {activeIndex + 1} of {images.length}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close gallery"
                  onClick={() => setLightboxOpen(false)}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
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
                  className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-primary shadow transition hover:bg-card md:left-5"
                >
                  <ArrowLeft size={20} />
                </button>

                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={next}
                  className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-primary shadow transition hover:bg-card md:right-5"
                >
                  <ArrowRight size={20} />
                </button>
              </div>

              {/* Thumbnails */}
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
          </div>,
          document.body,
        )}
    </>
  );
}

function KeyFeatures({ features }: { features: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const limit = 3;
  const visible = expanded ? features : features.slice(0, limit);

  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold">Key Features</h4>
      <ul className="space-y-2">
        {visible.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-sm text-secondary"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
            {feature}
          </li>
        ))}
      </ul>

      {features.length > limit && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:opacity-70"
        >
          {expanded ? "Show less" : `Show ${features.length - limit} more`}
          <ChevronDown
            size={16}
            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  );
}

function Description({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [text, expanded]);

  return (
    <div className="mt-4">
      <p
        ref={ref}
        className={`text-sm leading-relaxed text-secondary md:text-base ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {text}
      </p>

      {(clamped || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:opacity-70"
        >
          {expanded ? "Show less" : "Read more"}
          <ChevronDown
            size={16}
            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  );
}

function SegmentTabs({
  value,
  onChange,
}: {
  value: string;
  onChange: (key: string) => void;
}) {
  const count = SEGMENTS.length;
  const idx = Math.max(
    0,
    SEGMENTS.findIndex((s) => s.key === value),
  );
  const shift = { transform: `translateY(-${(idx * 100) / count}%)` };

  return (
    <>
      {/* Desktop */}
      <div className="hidden grid-cols-2 gap-6 border-b border-border sm:grid">
        {SEGMENTS.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => onChange(s.key)}
            className={`-mb-px border-b-[3px] pb-[18px] text-left transition ${
              value === s.key
                ? "border-primary opacity-100"
                : "border-transparent opacity-45 hover:opacity-80"
            }`}
          >
            <strong className="block text-3xl font-semibold tracking-tight">
              {s.title}
            </strong>
            <span className="mt-1 block text-sm text-secondary">{s.desc}</span>
          </button>
        ))}
      </div>

      {/* Mobile: odometer */}
      <button
        type="button"
        aria-label="Ganti kategori project"
        onClick={() => onChange(SEGMENTS[(idx + 1) % count].key)}
        className="flex w-full items-stretch gap-4 border-b border-border pb-4 text-left sm:hidden"
      >
        <span className="block min-w-0 flex-1">
          <span className="block h-[1.2em] overflow-hidden text-[28px] font-semibold leading-[1.2em] tracking-tight">
            <span
              className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={shift}
            >
              {SEGMENTS.map((s) => (
                <span key={s.key} className="block h-[1.2em] whitespace-nowrap">
                  {s.title}
                </span>
              ))}
            </span>
          </span>

          <span className="mt-1.5 block h-[2.7em] overflow-hidden text-sm leading-[1.35em] text-secondary">
            <span
              className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={shift}
            >
              {SEGMENTS.map((s) => (
                <span key={s.key} className="block h-[2.7em]">
                  {s.desc}
                </span>
              ))}
            </span>
          </span>
        </span>

        <span className="flex flex-col justify-center gap-2" aria-hidden>
          {SEGMENTS.map((s, i) => (
            <span
              key={s.key}
              className={`w-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "h-[18px] bg-primary" : "h-1.5 bg-border"
              }`}
            />
          ))}
        </span>
      </button>
    </>
  );
}

const FeaturedProject = ({ projects }: { projects: Project[] }) => {
  const [segment, setSegment] = useState<string>(
    SEGMENTS.find((s) => projects.some((p) => p.segment === s.key))?.key ??
      SEGMENTS[0].key,
  );
  const visibleProjects = projects.filter((p) => p.segment === segment);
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

        <div className="mb-10">
          <SegmentTabs value={segment} onChange={setSegment} />
        </div>

        {visibleProjects.length === 0 && (
          <p className="text-sm text-secondary">
            Belum ada project di kategori ini.
          </p>
        )}

        <div className="space-y-10">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`
        grid items-center gap-8
        rounded-3xl border border-border
        bg-card p-5
        shadow-sm backdrop-blur-xl
        dark:bg-white/[0.035]
        dark:shadow-none
        sm:p-7
        lg:grid-cols-[1.35fr_0.85fr]
        lg:gap-16
        lg:border-0 lg:border-t
        lg:bg-card
      lg:backdrop-blur-none
        ${index !== 0 ? "lg:pt-8 md:lg:pt-10" : ""}
        ${index !== visibleProjects.length - 1 ? "lg:pb-8 md:lg:pb-10" : ""}
      `}
            >
              <ProjectGallery
                images={project.images.map(mediaUrl)}
                title={project.title}
              />

              <div className="space-y-6">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-wider text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-border" />
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-secondary">
                      {project.category}
                    </p>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-secondary">
                    {project.subtitle}
                  </p>

                  <Description text={project.description} />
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
                  <KeyFeatures features={project.features} />
                </div>

                {(project.live_url?.trim() || project.github_url?.trim()) && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.live_url?.trim() && (
                      <a
                        href={project.live_url}
                        data-track="live_demo"
                        data-label={project.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
                      >
                        Live Demo <ArrowUpRight size={16} />
                      </a>
                    )}
                    {project.github_url?.trim() && (
                      <a
                        href={project.github_url}
                        data-track="project_github"
                        data-label={project.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-primary transition hover:bg-muted"
                      >
                        <Github size={16} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
