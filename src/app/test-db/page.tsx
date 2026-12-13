import { getProfile, getTechStack, getProjects } from "@/lib/portfolio";

export default async function Page() {
  const [profile, tech, projects] = await Promise.all([
    getProfile(),
    getTechStack(),
    getProjects(),
  ]);
  return (
    <pre className="p-6 text-xs">
      {JSON.stringify({ profile, tech: tech.length, projects }, null, 2)}
    </pre>
  );
}
