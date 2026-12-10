import { useRef, useState } from "react";
import type { ViewerDoc } from "./data/content";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Paths from "./components/Paths";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import WhatsAppBar from "./components/WhatsAppBar";
import DocViewer from "./components/DocViewer";

function App() {
  const [doc, setDoc] = useState<ViewerDoc | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const openDoc = (next: ViewerDoc, from: HTMLElement) => {
    opener.current = from;
    setDoc(next);
  };

  // Al cerrar la ventana, el foco vuelve al botón que la abrió.
  const closeDoc = () => {
    setDoc(null);
    opener.current?.focus();
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Paths onOpenDoc={openDoc} />
        <About />
        <Experience />
        <Services />
        <Projects />
        <Skills />
        <Testimonials />
        <Certificates onOpenDoc={openDoc} />
        <Contact onOpenDoc={openDoc} />
      </main>
      <WhatsAppBar />
      {doc && <DocViewer doc={doc} onClose={closeDoc} />}
    </>
  );
}

export default App;
