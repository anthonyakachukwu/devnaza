
import EngineeringApproach from "./sections/EngineeringApproach";
import SelectedWorks from "./sections/SelectedWorks";
import Navbar from "./components/layout/Navbar";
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
      </main>
    </>
  );
}

export default App;
