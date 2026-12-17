import Link from "next/link";

export default function CmsHome() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Link
        href="/cms/profile"
        className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
      >
        <h2 className="font-semibold">Profile</h2>
        <p className="mt-1 text-sm text-secondary">Hero & About Me</p>
      </Link>
      <Link
        href="/cms/tech-stack"
        className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
      >
        <h2 className="font-semibold">Tech Stack</h2>
        <p className="mt-1 text-sm text-secondary">Teknologi di About Me</p>
      </Link>
      <Link
        href="/cms/projects"
        className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
      >
        <h2 className="font-semibold">Projects</h2>
        <p className="mt-1 text-sm text-secondary">Featured Projects</p>
      </Link>
      <Link
        href="/cms/experience"
        className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
      >
        <h2 className="font-semibold">Experience</h2>
        <p className="mt-1 text-sm text-secondary">Riwayat pekerjaan</p>
      </Link>
      <Link
        href="/cms/education"
        className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
      >
        <h2 className="font-semibold">Education</h2>
        <p className="mt-1 text-sm text-secondary">Riwayat pendidikan</p>
      </Link>
    </div>
  );
}
