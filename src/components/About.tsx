import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import profileImg from "../assets/profile.jpg";

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".about-reveal-el",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }
  }, [isInView]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-bg relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16 sm:mb-24">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
            01 / Story
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl text-brand-primary font-normal tracking-tight font-serif italic">
            Architecting growth, <br className="hidden sm:inline" />
            one pixel at a time.
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Interactive Portrait Frame */}
          <div className="lg:col-span-5 about-reveal-el relative group overflow-hidden">
            <div className="aspect-[4/5] bg-brand-surface relative z-10 overflow-hidden border border-brand-border group-hover:border-brand-accent/30 transition-colors duration-500">
              <img
                src={profileImg}
                alt="Arun profile portrait"
                className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 scale-100 hover:scale-[1.03] transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
              />
              <div className="absolute inset-0 bg-brand-bg/10 pointer-events-none mix-blend-overlay" />
            </div>
            {/* Minimal designer frame border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-accent/20 z-0 pointer-events-none group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
          </div>

          {/* Right: Narrative & Editorial Cards */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="about-reveal-el">
              <p className="text-lg text-brand-secondary font-light leading-relaxed">
                As a Computer Science Graduate with a multi-disciplinary focus, I bridge the gap between engineering, aesthetics, and business growth. I don't just build components—I craft trust-building systems.
              </p>
            </div>

            {/* Asymmetric Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              
              {/* Card 1: Core Foundation */}
              <div className="about-reveal-el premium-card p-8 flex flex-col justify-between aspect-[1.4/1]">
                <div>
                  <span className="text-[10px] text-brand-accent uppercase tracking-widest block mb-4">
                    Background
                  </span>
                  <h3 className="text-xl text-brand-primary font-normal font-serif italic mb-2">
                    Computer Science Graduate
                  </h3>
                  <p className="text-xs text-brand-secondary/80 leading-relaxed font-light">
                    Deep foundation in system mechanics, algorithms, and databases (SQL, Python).
                  </p>
                </div>
                <div className="text-[9px] uppercase tracking-widest text-brand-secondary/40 font-semibold self-end">
                  BS CS.
                </div>
              </div>

              {/* Card 2: Development */}
              <div className="about-reveal-el premium-card p-8 flex flex-col justify-between aspect-[1.4/1]">
                <div>
                  <span className="text-[10px] text-brand-accent uppercase tracking-widest block mb-4">
                    Development
                  </span>
                  <h3 className="text-xl text-brand-primary font-normal font-serif italic mb-2">
                    Frontend Engineering
                  </h3>
                  <p className="text-xs text-brand-secondary/80 leading-relaxed font-light">
                    Creating responsive, pixel-perfect layouts using React, TypeScript, and modern styling architectures.
                  </p>
                </div>
                <div className="text-[9px] uppercase tracking-widest text-brand-secondary/40 font-semibold self-end">
                  React / TS
                </div>
              </div>

              {/* Card 3: Strategy */}
              <div className="about-reveal-el premium-card p-8 flex flex-col justify-between aspect-[1.4/1]">
                <div>
                  <span className="text-[10px] text-brand-accent uppercase tracking-widest block mb-4">
                    Acquisition
                  </span>
                  <h3 className="text-xl text-brand-primary font-normal font-serif italic mb-2">
                    Digital Marketing & SEO
                  </h3>
                  <p className="text-xs text-brand-secondary/80 leading-relaxed font-light">
                    Extending reach via data-driven search engine optimization, content direction, and organic social growth.
                  </p>
                </div>
                <div className="text-[9px] uppercase tracking-widest text-brand-secondary/40 font-semibold self-end">
                  Visibility
                </div>
              </div>

              {/* Card 4: Personal Philosophy */}
              <div className="about-reveal-el premium-card p-8 flex flex-col justify-between aspect-[1.4/1]">
                <div>
                  <span className="text-[10px] text-brand-accent uppercase tracking-widest block mb-4">
                    Focus
                  </span>
                  <h3 className="text-xl text-brand-primary font-normal font-serif italic mb-2">
                    A Balanced Life
                  </h3>
                  <p className="text-xs text-brand-secondary/80 leading-relaxed font-light">
                    Driven by continuous learning, keeping fit, and the strategic teamwork of football.
                  </p>
                </div>
                <div className="text-[9px] uppercase tracking-widest text-brand-secondary/40 font-semibold self-end">
                  Growth Mindset
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
