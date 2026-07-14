import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import BackToTop from "@/components/layout/BackToTop";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Research from "@/components/sections/Research";
import Industrial from "@/components/sections/Industrial";
import Skills from "@/components/sections/Skills";
import Leadership from "@/components/sections/Leadership";
import Outreach from "@/components/sections/Outreach";
import Hobbies from "@/components/sections/Hobbies";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Industrial />
        <Skills />
        <Leadership />
        <Outreach />
        <Hobbies />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
