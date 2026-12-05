"use client";

import { useEffect, useState } from "react";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import Image from "next/image";

type EducationItem = {
  date: string;
  title: string;
  subtitle: string;
  location?: string;
  gpa?: string;
  thesis?: string;
};

const Education = () => {
  const [educationData, setEducationData] = useState<EducationItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/page-data");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setEducationData(data?.educationData ?? []);
      } catch (error) {
        console.error("Error fetching education:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="education" className="floating-orbs py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
              Education
            </p>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              Academic background.
            </h2>
          </div>

          <div className="space-y-6">
            {educationData.map((item, index) => (
              <article
                key={index}
                className="rounded-2xl border border-border bg-card p-6 md:p-8"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-card p-2">
                    <Image
                      src="/images/education/upnvj.png"
                      alt="Logo UPN Veteran Jakarta"
                      width={48}
                      height={48}
                      className="size-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm font-medium text-secondary">
                          {item.subtitle}
                        </p>
                        {item.location && (
                          <p className="mt-1 text-sm text-secondary">
                            {item.location}
                          </p>
                        )}
                      </div>

                      <span className="w-fit rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-secondary">
                        {item.date}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {item.gpa && (
                        <div className="rounded-xl border border-border p-4">
                          <div className="mb-2 flex items-center gap-2 text-secondary">
                            <Award size={16} />
                            <span className="text-xs font-medium uppercase tracking-wider">
                              GPA
                            </span>
                          </div>
                          <p className="text-2xl font-semibold text-primary">
                            {item.gpa}
                          </p>
                        </div>
                      )}

                      {item.thesis && (
                        <div className="rounded-xl border border-border p-4 sm:col-span-2">
                          <div className="mb-3 flex items-center gap-2 text-secondary">
                            <BookOpen size={16} />
                            <span className="text-xs font-medium uppercase tracking-wider">
                              Final Thesis
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-primary">
                            {item.thesis}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
