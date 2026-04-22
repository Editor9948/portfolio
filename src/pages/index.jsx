import Navbar from "../components/Portfolio/Navbar.jsx";
import Hero from "../components/Portfolio/Hero.jsx";
import TechMarquee from "../components/Portfolio/TechMarquee.jsx";
import About from "../components/Portfolio/About.jsx";
import Skills from "../components/Portfolio/Skills.jsx";
import Projects from "../components/Portfolio/Projects.jsx";
import Contact from "../components/Portfolio/Contact.jsx";
import Footer from "../components/Portfolio/Footer.jsx";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
