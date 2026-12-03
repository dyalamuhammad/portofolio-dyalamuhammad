import Divider from "./components/divider";
import AboutMe from "./components/home/about-me";
import Education from "./components/home/education";
import Experience from "./components/home/experience";
import FeaturedProject from "./components/home/featured-project";
import FeaturedWork from "./components/home/featured-work";
import HeroSection from "./components/home/hero-section";

const page = () => {
  return (
    <main>
      <HeroSection />
      <Divider />
      <AboutMe />
      <Divider />
      <FeaturedProject />
      <Divider />
      <Experience />
      <Divider />
      <Education />
      <Divider />
    </main>
  );
};

export default page;
