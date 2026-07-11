import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  // Parallax motion tracking for a luxury subtle grid background
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Map mouse movement to subtle translations (parallax)
  const bgX = useTransform(mouseX, [-400, 400], [-15, 15]);
  const bgY = useTransform(mouseY, [-400, 400], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // GSAP entrance animation for text splits/letters (no bounce, premium slide + blur)
    const ctx = gsap.context(() => {
      // Split header animate
      gsap.fromTo(
        ".reveal-line",
        { y: "100%", opacity: 0, filter: "blur(5px)" },
        {
          y: "0%",
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.4,
          stagger: 0.15,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".fade-in-el",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.6,
        }
      );
    }, containerRef);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, [mouseX, mouseY]);

  const roles = [
    "Frontend Web Developer",
    "Web Designer",
    "Digital Marketing Specialist",
    "Social Media Manager",
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 overflow-hidden bg-brand-bg select-none"
    >
      {/* Editorial grid lines background (very subtle dark line markers) */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-[0.03] pointer-events-none"
      >
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-brand-primary" />
        ))}
      </motion.div>

      {/* Subtle gold center blur - luxury backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl text-center z-10 flex flex-col items-center">
        {/* Intro tag line */}
        <div className="reveal-text-container mb-6">
          <p className="reveal-line uppercase tracking-widest text-[10px] sm:text-xs text-brand-accent font-semibold">
            Hi, I'm Arun
          </p>
        </div>

        {/* Big Editorial Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-brand-primary font-normal max-w-4xl"
        >
          <div className="reveal-text-container py-1.5">
            <span className="reveal-line block">
              Building Websites
            </span>
          </div>
          <div className="reveal-text-container py-1.5">
            <span className="reveal-line block font-serif italic text-brand-accent">
              That Help Businesses
            </span>
          </div>
          <div className="reveal-text-container py-1.5">
            <span className="reveal-line block">
              Grow.
            </span>
          </div>
        </h1>

        {/* Roles Carousel/Tags */}
        <div ref={subRef} className="fade-in-el flex flex-wrap justify-center gap-x-4 gap-y-2 mt-8 max-w-2xl">
          {roles.map((role, idx) => (
            <span
              key={idx}
              className="text-xs uppercase tracking-wider text-brand-secondary flex items-center gap-2"
            >
              {role}
              {idx < roles.length - 1 && (
                <span className="w-1 h-1 rounded-full bg-brand-accent/50 inline-block" />
              )}
            </span>
          ))}
        </div>

        {/* Professional Intro Text */}
        <p className="fade-in-el text-sm sm:text-base text-brand-secondary/80 max-w-2xl mt-8 font-light leading-relaxed">
          I build modern, responsive, and high-performance websites that help businesses grow online. I specialize in React, Tailwind CSS, SEO, and digital marketing.
        </p>

        {/* Navigation CTAs */}
        <div className="fade-in-el flex flex-col sm:flex-row items-center gap-6 mt-12">
          <a
            href="#projects"
            className="group flex items-center gap-3 px-8 py-4 bg-brand-accent text-brand-bg text-xs uppercase tracking-widest font-semibold hover:bg-brand-primary hover:text-brand-bg transition-all duration-300"
          >
            View My Work
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-brand-border text-brand-primary text-xs uppercase tracking-widest hover:border-brand-accent hover:text-brand-accent transition-colors duration-300"
          >
            Let's Work Together
          </a>
        </div>
      </div>

      {/* Decorative vertical down marker */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 overflow-hidden w-[1px] h-12 bg-brand-border pointer-events-none">
        <motion.div
          animate={{
            y: ["-100%", "100%"],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-full h-1/2 bg-brand-accent"
        />
      </div>
    </section>
  );
}
