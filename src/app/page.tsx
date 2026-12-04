import AboutMe from "./components/home/about-me";
import Education from "./components/home/education";
import Experience from "./components/home/experience";
import FeaturedProject from "./components/home/featured-project";
import HeroSection from "./components/home/hero-section";

const page = () => {
  return (
    <main>
      <HeroSection />
      <AboutMe />
      <FeaturedProject />
      <Experience />
      <Education />
    </main>
  );
};

export default page;
