import AboutMe from "@/components/about-me";
import Contact from "@/components/contact";
import Footers from "@/components/footers";
import Headers from "@/components/headers";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import Services from "@/components/services";

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <main>
        <Headers />
        <AboutMe />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footers />
    </>
  );
}
