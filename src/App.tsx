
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
      </main>
    </>
  );
}

export default App;
