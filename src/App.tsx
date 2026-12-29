
import EngineeringApproach from "./sections/EngineeringApproach";
import SelectedWorks from "./sections/SelectedWorks";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import TechStack from "./sections/TechStack";
import Contact from "./sections/Contact";
import About from "./sections/About";
import Hero from "./sections/Hero";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWorks />
        <About />
        <EngineeringApproach />
        <Experience />
        <Education />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
