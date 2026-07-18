import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Growth } from "@/components/sections/Growth";
import { Contact } from "@/components/sections/Contact";

function App() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main className="bg-base">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Growth />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
