
import SelectedWorks from "./sections/SelectedWorks";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWorks />
      </main>
    </>
  );
}

export default App;
