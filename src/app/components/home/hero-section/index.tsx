"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";
import type { Profile } from "@/lib/portfolio";
import { mediaUrl } from "@/lib/media";

import { useRef } from "react";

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

const HeroSection = ({ profile }: { profile: Profile }) => {
  const socialLinks = [
    {
      img: "/images/icon/github-icon.svg",
      href: profile.github_url,
      label: "GitHub",
    },
    {
      img: "/images/icon/linkedin-icon.svg",
      href: profile.linkedin_url,
      label: "LinkedIn",
    },
    {
      img: "/images/icon/gmail-icon.svg",
      href: `mailto:${profile.email}`,
      label: "Email",
    },
  ];
  return (
    <section
      id="home"
      className="animated-grid container flex min-h-[90vh] items-center py-28"
    >
      <div className="mx-auto w-full max-w-4xl animate-fade-up">
        {/* Profile */}
        <div className="mb-8 flex items-center gap-4">
          <Image
            src={mediaUrl(profile.avatar_path)}
            alt={profile.full_name}
            width={76}
            height={76}
            priority
            className="size-[76px] rounded-full object-cover"
          />

          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{profile.full_name}</h2>

            <div className="flex items-center gap-2 text-sm text-secondary">
              <MapPin size={14} />
              {profile.location}
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-secondary">
            {profile.role_label}
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {profile.headline}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            {profile.intro}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span data-track="cv" className="contents">
            <MagneticButton href={mediaUrl(profile.cv_url)} primary>
              <ArrowDownToLine size={16} />
              Download CV
            </MagneticButton>
          </span>

          <MagneticButton href={`mailto:${profile.email}`}>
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
