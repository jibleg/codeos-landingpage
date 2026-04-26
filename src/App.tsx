import { Background } from "./components/Background";
import { Navbar } from "./components/Navbar";
import { WhatsappFab } from "./components/WhatsappFab";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { Stack } from "./sections/Stack";
import { Projects } from "./sections/Projects";
import { Process } from "./sections/Process";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Stack />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab />
    </div>
  );
}
