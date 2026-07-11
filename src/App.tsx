import { useEffect } from "react";
import Lenis from "lenis";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { WhyWorkWithMe } from "./components/WhyWorkWithMe";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ultra-smooth exponential ease
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-primary antialiased font-sans">
      {/* Luxury Custom Follower Cursor */}
      <CustomCursor />

      {/* Global Minimal Navigation */}
      <Navbar />

      {/* Main Structural Layout */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* Animated Statistics Section */}
        <Stats />

        {/* 2. About Me */}
        <About />

        {/* 3. Services */}
        <Services />

        {/* 4. Projects */}
        <Projects />

        {/* 5. Skills */}
        <Skills />

        {/* 6. Why Work With Me */}
        <WhyWorkWithMe />

        {/* 7. Contact */}
        <Contact />
      </main>

      {/* 8. Minimal Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918270346412?text=Hi%20Arun,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-brand-surface border border-brand-border hover:border-brand-accent hover:text-brand-bg text-brand-accent flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-brand-accent/20 rounded-none group"
        aria-label="Contact on WhatsApp"
      >
        <svg
          className="w-5 h-5 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.449 5.425 0 9.838-4.411 9.84-9.84.002-2.63-1.023-5.101-2.884-6.963C16.36 1.936 13.886.912 11.257.912c-5.427 0-9.84 4.412-9.842 9.84 0 1.554.415 3.013 1.203 4.298l.452.721-1.101 4.02 4.124-1.082.723.429zm8.563-3.136c-.324-.162-1.92-.949-2.216-1.056-.297-.109-.513-.162-.73.162-.216.324-.838 1.056-1.026 1.272-.188.216-.377.243-.7.081-.324-.162-1.372-.507-2.613-1.616-.966-.862-1.618-1.927-1.808-2.251-.19-.324-.02-.5-.181-.661-.147-.145-.324-.379-.486-.569-.162-.19-.216-.324-.324-.541-.109-.216-.054-.405-.028-.567.027-.162.216-.514.324-.676.109-.162.145-.27.217-.406.072-.135.036-.252-.016-.414-.056-.162-.513-1.237-.703-1.692-.186-.45-.39-.39-.513-.39-.109-.004-.234-.006-.378-.006-.145 0-.379.054-.577.27-.198.216-.757.739-.757 1.8 0 1.062.774 2.09.88 2.233.109.145 1.523 2.324 3.69 3.26.516.222.918.356 1.233.456.52.165 1 .142 1.377.085.42-.063 1.296-.53 1.48-.97.185-.438.185-.812.13-.892-.05-.08-.2-.13-.524-.292z" />
        </svg>
      </a>
    </div>
  );
}

export default App;
