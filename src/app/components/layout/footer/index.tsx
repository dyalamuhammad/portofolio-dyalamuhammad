import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/dyalamuhammad",
    icon: "/images/icon/github-icon.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dyalamuhammad",
    icon: "/images/icon/linkedin-icon.svg",
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/40 py-6">
      <div className="container py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-secondary">
                What's Next?
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Let's build something great together.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-secondary md:text-base">
                Have a project in mind or an opportunity to discuss? Feel free
                to reach out. I'd love to hear from you.
              </p>

              <Link
                href="mailto:dyalamuhammad@gmail.com"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
              >
                <Mail size={16} />
                Get in Touch
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="flex flex-col gap-4 md:items-end">
              <p className="text-sm font-semibold">
                Dyala Muhammad Panahpertama
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="rounded-full border border-border bg-card p-3 transition hover:-translate-y-1 hover:bg-muted"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="dark:invert"
                    />
                  </Link>
                ))}

                <Link
                  href="mailto:dyalamuhammad@gmail.com"
                  aria-label="Email"
                  className="rounded-full border border-border bg-card p-3 transition hover:-translate-y-1 hover:bg-muted"
                >
                  <Mail size={18} />
                </Link>
              </div>

              <Link
                href="#home"
                className="inline-flex items-center gap-2 text-sm text-secondary transition hover:text-primary"
              >
                Back to top
                <ArrowUp size={15} />
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-secondary sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Dyala Muhammad. All rights reserved.
            </p>
            <p>Designed & developed with care.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
