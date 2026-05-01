import Navbar from "./Components/Navbar";
import Home from "./Home/Home";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects"; // ✅ correct
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="bg-[#171d32] min-h-screen w-full">
      <Navbar />
      <Home />
      <About />
      <Experience />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;