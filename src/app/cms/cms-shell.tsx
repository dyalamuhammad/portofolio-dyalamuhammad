"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BarChart3,
  Briefcase,
  Code2,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import LogoutButton from "./logout-button";

const MENU = [
  { href: "/cms", label: "Dashboard", icon: LayoutDashboard },
  { href: "/cms/profile", label: "Profile", icon: User },
  { href: "/cms/tech-stack", label: "Tech Stack", icon: Code2 },
  { href: "/cms/projects", label: "Projects", icon: FolderOpen },
  { href: "/cms/experience", label: "Experience", icon: Briefcase },
  { href: "/cms/education", label: "Education", icon: GraduationCap },
  { href: "/cms/analytics", label: "Analytics", icon: BarChart3 },
];

const SITE_URL = "https://dyalamuhammad.vercel.app";

const iconBtn =
  "inline-flex size-9 items-center justify-center rounded-lg border border-border hover:bg-muted";

type Props = {
  name: string;
  role: string;
  avatar: string;
  children: React.ReactNode;
};

export default function CmsShell({ name, role, avatar, children }: Props) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  // Di HP sidebar selalu lebar penuh, mode ciut hanya untuk desktop
  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

  return (
    <div className="flex min-h-screen">
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-border bg-card transition-[translate,visibility] lg:visible lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
          collapsed && "lg:w-20",
        )}
      >
        <div
          className={cn(
            "flex h-16 items-center justify-between border-b border-border px-4",
            collapsed && "lg:justify-center",
          )}
        >
          <span className={cn("font-semibold", hideWhenCollapsed)}>
            Portfolio CMS
          </span>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(iconBtn, "hidden lg:inline-flex")}
            aria-label={collapsed ? "Lebarkan sidebar" : "Ciutkan sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </button>
          <button
            onClick={() => setOpen(false)}
            className={cn(iconBtn, "lg:hidden")}
            aria-label="Tutup menu"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {MENU.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/cms" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                  active
                    ? "bg-primary font-medium text-primary-foreground"
                    : "text-secondary hover:bg-muted hover:text-foreground",
                  collapsed && "lg:justify-center",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className={hideWhenCollapsed}>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-border p-3">
          <div
            className={cn(
              "flex items-center gap-3",
              collapsed && "lg:justify-center",
            )}
          >
            {avatar && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt=""
                className="size-9 shrink-0 rounded-full object-cover"
              />
            )}
            <div className={cn("min-w-0", hideWhenCollapsed)}>
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="truncate text-xs text-secondary">{role}</p>
            </div>
          </div>
          <LogoutButton compact={collapsed} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 lg:px-8">
          <button
            onClick={() => setOpen(true)}
            className={cn(iconBtn, "lg:hidden")}
            aria-label="Buka menu"
          >
            <Menu className="size-4" />
          </button>

          <div className="ml-auto flex items-center gap-2">
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-muted"
            >
              <ExternalLink className="size-4" />
              Lihat portfolio
            </a>
            <button
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className={iconBtn}
              aria-label="Ganti tema"
            >
              <Moon className="size-4 dark:hidden" />
              <Sun className="hidden size-4 dark:block" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
