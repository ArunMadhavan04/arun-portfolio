import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { statisticsData } from "../data/stats";

interface CountUpProps {
  value: number | string;
  duration?: number;
  trigger: boolean;
}

function CountUp({ value, duration = 1500, trigger }: CountUpProps) {
  const [count, setCount] = useState<number | string>(typeof value === "number" ? 0 : value);

  useEffect(() => {
    if (!trigger || typeof value !== "number") return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration, trigger]);

  return <>{count}</>;
}

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".stat-card-reveal",
        { opacity: 0, y: 20 },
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
      id="stats"
      ref={sectionRef}
      className="py-16 sm:py-20 px-6 bg-brand-bg relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statisticsData.map((stat, idx) => (
            <div
              key={idx}
              className="stat-card-reveal premium-card bg-brand-surface/30 backdrop-blur-md border border-brand-border/60 shadow-2xl p-8 flex flex-col justify-between min-h-[180px] group transition-all duration-500 hover:-translate-y-1 hover:border-brand-accent/20 overflow-hidden relative"
            >
              {/* Subtle gold glow overlay on hover */}
              <div className="gold-glow-subtle top-0 right-0 -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              <div className="relative z-10">
                {/* Numeric value with prefix/suffix */}
                <h3 className="text-4xl sm:text-5xl font-serif italic text-brand-accent font-normal tracking-tight mb-2 select-none">
                  <CountUp value={stat.value} trigger={isInView} />
                  <span className="font-sans not-italic ml-0.5">{stat.suffix}</span>
                </h3>

                {/* Stat label */}
                <p className="text-xs uppercase tracking-widest text-brand-primary font-semibold mb-3">
                  {stat.label}
                </p>
              </div>

              {/* Stat description */}
              <p className="relative z-10 text-[11px] text-brand-secondary/70 leading-relaxed font-light mt-auto">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
