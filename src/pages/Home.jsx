import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import AIExpertise from "../components/AIExpertise/AIExpertise";
import Experience from "../components/Experience/Experience";
import Certifications from "../components/Certifications/Certifications";
import Education from "../components/Education/Education";
import Achievements from "../components/Achievements/Achievements";
import Statistics from "../components/Statistics/Statistics";
// import Testimonials from "../components/Testimonials/Testimonials";
import Contact from "../components/Contact/Contact";

const Home = () => (
  <>
    <Hero />
    <Statistics />
    <About />
    <Skills />
    <Projects />
    <AIExpertise />
    <Experience />
    <Certifications />
    <Education />
    <Achievements />
    {/* <Testimonials /> */}
    <Contact />
  </>
);

export default Home;