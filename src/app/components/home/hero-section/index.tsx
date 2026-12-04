"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";

import { useRef } from "react";

const socialLinks = [
  {
    img: "/images/icon/github-icon.svg",
    href: "https://github.com/dyalamuhammad",
    label: "GitHub",
  },
  {
    img: "/images/icon/linkedin-icon.svg",
    href: "https://www.linkedin.com/in/dyalamuhammad",
    label: "LinkedIn",
  },
  {
    img: "/images/icon/gmail-icon.svg",
    href: "mailto:dyalamuhammad@gmail.com",
    label: "Email",
  },
];

function MagneticButton({
  children,
  href,
  primary = false,
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    event.currentTarget.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  };

  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <Link
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
        primary
          ? "bg-primary text-primary-foreground hover:bg-primary/85"
          : "border border-border text-primary hover:bg-muted"
      }`}
    >
      {children}
    </Link>
  );
}

const HeroSection = () => {
  return (
    <section
      id="home"
      className="animated-grid container flex min-h-[90vh] items-center py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-4xl animate-fade-up">
        {/* Profile */}
        <div className="mb-8 flex items-center gap-4">
          <Image
            src="/images/hero-sec/user.jpeg"
            alt="Dyala Muhammad Panahpertama"
            width={76}
            height={76}
            priority
            className="size-[76px] rounded-full object-cover"
          />

          <div className="space-y-1">
            <h2 className="text-lg font-semibold">
              Dyala Muhammad Panahpertama
            </h2>

            <div className="flex items-center gap-2 text-sm text-secondary">
              <MapPin size={14} />
              Jakarta, Indonesia
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-secondary">
            Full Stack Web Developer
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Building digital experiences through code.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Full Stack Developer with 3 years of experience building scalable
            web applications, SaaS platforms, and internal systems. Passionate
            about creating practical solutions through technology.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton href="/Dyala_Muhammad_Panahpertama_CV_P.pdf" primary>
            <ArrowDownToLine size={16} />
            Download CV
          </MagneticButton>

          <MagneticButton href="mailto:dyalamuhammad@gmail.com">
            Let's Connect
            <ArrowUpRight size={16} />
          </MagneticButton>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex items-center gap-3">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target={social.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="rounded-full border border-border p-3 transition-all hover:-translate-y-1 hover:bg-muted"
            >
              <Image
                src={social.img}
                alt=""
                width={18}
                height={18}
                className="dark:invert"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
