import { ChatWidget } from "@/components/ChatWidget";
import { Contact, Footer } from "@/components/Contact";
import { Experience, Lab } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { MobileBar } from "@/components/MobileBar";
import { MotionRoot } from "@/components/MotionRoot";
import { Nav } from "@/components/Nav";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-accent-ink">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Experience />
        <Lab />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <ChatWidget />
      <MotionRoot />
    </>
  );
}
