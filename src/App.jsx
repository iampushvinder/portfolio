import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import TimelineSection from './sections/TimelineSection';
import ContactSection from './sections/ContactSection';
import useLenisSmoothScroll from './utils/useLenisSmoothScroll';

const App = () => {
  useLenisSmoothScroll();

  return (
    <div className="bg-noise relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(167,139,250,0.16),transparent_35%)]" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default App;
