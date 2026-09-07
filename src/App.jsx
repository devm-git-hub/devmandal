import Navbar from "./Components/Navbar";
import Home from "./Home/Home";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Journey from "./Components/Journey";
import Certifications from "./Components/Certifications";
import GithubSection from "./Components/GithubSection";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="bg-[#0b0e1a] min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Certifications />
      <GithubSection />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
