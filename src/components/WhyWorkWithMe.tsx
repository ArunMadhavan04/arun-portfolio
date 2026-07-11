import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { Sparkles, Shield, Rocket, Target, CheckCircle2, TrendingUp, HeartHandshake } from "lucide-react";

export function WhyWorkWithMe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".why-reveal-el",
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

  const argumentsList = [
    {
      num: "01",
      title: "Modern Design Philosophy",
      desc: "Websites that reflect expensive, clean, minimal brand architecture. No clutter, only refined attention to editorial hierarchy.",
      icon: Sparkles,
    },
    {
      num: "02",
      title: "Pixel-Perfect Responsiveness",
      desc: "Ensuring identical high-end layouts across smartphones, large tablet screens, notebooks, and wide desktop displays.",
      icon: Shield,
    },
    {
      num: "03",
      title: "Speed & Performance Built-in",
      desc: "Optimizing asset compression, clean rendering cycles, and light bundle sizes to score top grades on core performance metrics.",
      icon: Rocket,
    },
    {
      num: "04",
      title: "SEO Friendly Execution",
      desc: "Building clean semantic HTML5 markup, loading dynamic metatags, and using structural indexing best practices to drive discovery.",
      icon: Target,
    },
    {
      num: "05",
      title: "Proactive Maintenance support",
      desc: "Providing security patches, updates, and dependency maintenance so your site runs flawlessly 24 hours a day, 365 days a year.",
      icon: CheckCircle2,
    },
    {
      num: "06",
      title: "Integrated Marketing Consulting",
      desc: "Translating digital traffic into real business revenue. Bridging the divide between product code and marketing conversions.",
      icon: TrendingUp,
    },
    {
      num: "07",
      title: "Long-Term Strategic Partnership",
      desc: "I operate as a direct extension of your team. Committed to supporting your brand scaling as technological demands adapt.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      id="why-work"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-bg relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col mb-16 sm:mb-24">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
            05 / Value Proposition
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl text-brand-primary font-normal tracking-tight font-serif italic">
            Why work with me? <br className="hidden sm:inline" />
            Designed for trust, built for growth.
          </h2>
        </div>

        {/* Row List Layout */}
        <div className="flex flex-col border-t border-brand-border/40">
          {argumentsList.map((arg, idx) => {
            const Icon = arg.icon;
            return (
              <div
                key={idx}
                className="why-reveal-el grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-b border-brand-border/40 items-start group hover:bg-brand-surface/20 px-4 transition-colors duration-300"
              >
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="font-serif italic text-xl text-brand-accent/40 group-hover:text-brand-accent transition-colors duration-300">
                    {arg.num}
                  </span>
                </div>

                {/* Title */}
                <div className="md:col-span-4 flex items-center gap-3">
                  <Icon className="text-brand-accent/30 group-hover:text-brand-accent transition-colors duration-300" size={16} />
                  <h3 className="text-lg sm:text-xl text-brand-primary font-normal tracking-tight group-hover:text-brand-accent transition-colors duration-300">
                    {arg.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="md:col-span-7">
                  <p className="text-xs sm:text-sm text-brand-secondary/80 font-light leading-relaxed">
                    {arg.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
