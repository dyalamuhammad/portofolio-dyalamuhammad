import Link from "next/link";
import LogoutButton from "./logout-button";

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <Link href="/cms" className="font-semibold">
          Portfolio CMS
        </Link>
        <LogoutButton />
      </header>
      <div className="mx-auto max-w-5xl p-6">{children}</div>
    </div>
  );
}
