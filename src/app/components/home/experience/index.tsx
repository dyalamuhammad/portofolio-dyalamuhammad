"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import Reveal from "@/app/components/ui/reveal";

type ExperienceItem = {
  company: string;
  role: string;
  type?: string;
  initials?: string;
  icon?: string;
  location: string;
  startYear: string;
  endYear: string;
  highlight?: string;
  bulletPoints: string[];
};

const Experience = () => {
  const [experienceData, setExperienceData] = useState<ExperienceItem[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height),
      );

      setTimelineProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [experienceData]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/page-data");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setExperienceData(data?.experienceData ?? []);
      } catch (error) {
        console.error("Error fetching experience:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section
      id="experience"
      className="floating-orbs bg-muted/40 py-20 md:py-28"
    >
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
              Experience
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
              My professional journey.
            </h2>
            <p className="mt-4 max-w-2xl text-secondary">
              Experiences and contributions throughout my software development
              journey.
            </p>
          </div>

          <div ref={timelineRef} className="relative">
            {/* Background Line */}
            <div className="absolute bottom-5 left-[23px] top-5 w-px bg-border md:left-[27px]" />

            {/* Animated Progress */}
            <div
              className="absolute left-[23px] top-5 z-[1] w-px bg-primary transition-[height] duration-150 md:left-[27px]"
              style={{
                height: `calc((100% - 2.5rem) * ${timelineProgress})`,
              }}
            />

            <div className="space-y-6">
              {experienceData.map((item, index) => {
                const isExpanded = expandedIndex === index;
                const visiblePoints = isExpanded
                  ? item.bulletPoints
                  : item.bulletPoints.slice(0, 2);

                return (
                  <Reveal key={`${item.company}-${index}`} delay={index * 0.1}>
                    <article className="relative pl-14 md:pl-16">
                      <div className="absolute left-0 top-5 z-10 flex size-12 items-center justify-center rounded-xl border border-border bg-card text-xs font-bold text-primary shadow-sm transition-all duration-500 hover:scale-110 hover:shadow-md md:size-14">
                        {item.icon ? (
                          <Image
                            src={item.icon}
                            alt={`${item.company} logo`}
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                        ) : (
                          item.initials
                        )}
                      </div>

                      <div className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-sm md:p-7">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">
                              {item.role}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-secondary">
                              {item.company}
                              {item.type && ` · ${item.type}`}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
                            <span className="rounded-full bg-muted px-3 py-1.5">
                              {item.startYear} – {item.endYear}
                            </span>
                            <span className="rounded-full border border-border px-3 py-1.5">
                              {item.location}
                            </span>
                          </div>
                        </div>

                        {item.highlight && (
                          <div className="mt-5 rounded-xl bg-muted/70 p-4">
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                              Key Impact
                            </p>
                            <p className="text-sm font-medium leading-relaxed text-primary">
                              {item.highlight}
                            </p>
                          </div>
                        )}

                        <ul className="mt-5 space-y-3">
                          {visiblePoints.map((point, pointIndex) => (
                            <li
                              key={pointIndex}
                              className="flex items-start gap-3 text-sm leading-relaxed text-secondary"
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                              {point}
                            </li>
                          ))}
                        </ul>

                        {item.bulletPoints.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedIndex(isExpanded ? null : index)
                            }
                            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:opacity-70"
                          >
                            {isExpanded ? "Show less" : "Show more"}
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
