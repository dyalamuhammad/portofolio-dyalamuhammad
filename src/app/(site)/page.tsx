import AboutMe from "../components/home/about-me";
import Education from "../components/home/education";
import Experience from "../components/home/experience";
import FeaturedProject from "../components/home/featured-project";
import HeroSection from "../components/home/hero-section";
import { getProfile, getProjects, getTechStack } from "@/lib/portfolio";

export const revalidate = 60;

const page = async () => {
  const [profile, tech, projects] = await Promise.all([
    getProfile(),
    getTechStack(),
    getProjects(),
  ]);

  if (!profile) return null;

  return (
    <main>
      <HeroSection profile={profile} />
      <AboutMe profile={profile} tech={tech} />
      <FeaturedProject projects={projects} />
      <Experience />
      <Education />
    </main>
  );
};

export default page;
