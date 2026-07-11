import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { Compass, Code, Briefcase, Search, Share2, Activity } from "lucide-react";

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".service-reveal-el",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }
  }, [isInView]);

  const services = [
    {
      num: "01",
      title: "Website Design",
      desc: "Creating editorial, high-end interfaces that align with your brand identity. Focused on visual hierarchy, typography, and intuitive customer paths.",
      tags: ["UI/UX Design", "Wireframing", "Framer", "Visual Identity"],
      icon: Compass,
    },
    {
      num: "02",
      title: "Custom Web Development",
      desc: "Pixel-perfect, production-grade applications built with React, TypeScript, and modern frameworks. Fast-loading, scalable, and responsive on all screens.",
      tags: ["React & TS", "Landing Pages", "Portfolios", "Interactions"],
      icon: Code,
    },
    {
      num: "03",
      title: "Business Websites",
      desc: "Scalable web solutions designed specifically to build consumer trust, display credentials, and capture premium leads to scale business revenue.",
      tags: ["E-commerce", "SaaS Frontends", "Trust Architectures"],
      icon: Briefcase,
    },
    {
      num: "04",
      title: "SEO Optimization",
      desc: "Restructuring code, meta tagging, and optimization techniques to ensure your business ranks high on search engine queries and targets organic search traffic.",
      tags: ["Technical SEO", "Keyword Auditing", "PageRank Strategy"],
      icon: Search,
    },
    {
      num: "05",
      title: "Digital Marketing & Socials",
      desc: "Building a coherent online narrative. Overseeing organic campaigns, managing social feeds, and converting online impressions into recurring brand advocates.",
      tags: ["Social Media", "Content Direction", "Marketing Funnels"],
      icon: Share2,
    },
    {
      num: "06",
      title: "Performance & Maintenance",
      desc: "Refining core web vitals, compressing asset chains, and performing regular site updates to ensure 24/7 responsiveness and modern security baselines.",
      tags: ["Core Web Vitals", "Security Auditing", "Code Auditing"],
      icon: Activity,
    },
  ];

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-surface relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col mb-16 sm:mb-24">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
            02 / Capabilities
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl text-brand-primary font-normal tracking-tight font-serif italic">
            Services designed to <br className="hidden sm:inline" />
            position your brand ahead.
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-reveal-el premium-card p-10 flex flex-col justify-between min-h-[380px] group transition-all duration-500 overflow-hidden"
              >
                {/* Gold Glow subtle underlay */}
                <div className="gold-glow-subtle top-0 right-0 -translate-y-1/3 translate-x-1/3" />
                
                <div className="relative z-10">
                  {/* Top line with number and icon */}
                  <div className="flex justify-between items-center mb-10">
                    <span className="font-serif italic text-2xl text-brand-accent/40 group-hover:text-brand-accent transition-colors duration-500">
                      {service.num}
                    </span>
                    <Icon className="text-brand-accent/20 group-hover:text-brand-accent/70 transition-colors duration-500" size={24} />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl text-brand-primary font-normal tracking-tight mb-4 group-hover:text-brand-accent transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-secondary/80 font-light leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                {/* Subtag pills */}
                <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-brand-border/40">
                  {service.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 bg-brand-bg/50 border border-brand-border text-[9px] uppercase tracking-widest text-brand-secondary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
