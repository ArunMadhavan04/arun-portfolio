import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".skill-reveal-el",
        { opacity: 0, y: 25 },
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

  const skillCategories = [
    {
      title: "Frontend",
      subtitle: "UI & Interface Systems",
      skills: [
        { name: "React", level: "Senior / Core" },
        { name: "TypeScript", level: "Robust Typing" },
        { name: "JavaScript (ES6+)", level: "Dynamic Logic" },
        { name: "Tailwind CSS", level: "Utility Layouts" },
        { name: "Responsive Design", level: "Multi-Screen" },
      ],
    },
    {
      title: "Backend",
      subtitle: "Database & Logic Layers",
      skills: [
        { name: "Python", level: "Scripting / Data" },
        { name: "SQL", level: "Data Architecture" },
        { name: "Node.js", level: "Backend APIs" },
        { name: "REST Integrations", level: "Data Handshakes" },
      ],
    },
    {
      title: "Tools & Workspace",
      subtitle: "Pipelines & Environments",
      skills: [
        { name: "Git", level: "Version Control" },
        { name: "GitHub", level: "Code Collaboration" },
        { name: "Vite", level: "Bundling Setup" },
        { name: "NPM / Yarn", level: "Package Systems" },
      ],
    },
    {
      title: "Marketing & Strategy",
      subtitle: "visibility & conversion",
      skills: [
        { name: "SEO Optimization", level: "Organic Search" },
        { name: "Social Media Strategy", level: "Audience Growth" },
        { name: "Digital Strategy", level: "Lead Funnels" },
        { name: "Copywriting", level: "Trust Building" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-surface relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col mb-16 sm:mb-24">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
            04 / Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl text-brand-primary font-normal tracking-tight font-serif italic">
            Engineered skill set, <br className="hidden sm:inline" />
            proven delivery systems.
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="skill-reveal-el premium-card p-8 flex flex-col justify-between group transition-all duration-500 overflow-hidden"
            >
              {/* Subtle gold decoration underlay */}
              <div className="gold-glow-subtle top-0 left-0 -translate-x-1/3 -translate-y-1/3" />
              
              <div className="relative z-10 w-full">
                {/* Header */}
                <div className="mb-8 border-b border-brand-border/60 pb-6">
                  <h3 className="text-xl text-brand-primary font-normal group-hover:text-brand-accent transition-colors duration-300">
                    {category.title}
                  </h3>
                  <span className="text-[9px] uppercase tracking-widest text-brand-secondary/50 block mt-1">
                    {category.subtitle}
                  </span>
                </div>

                {/* Skill List */}
                <ul className="flex flex-col gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex flex-col gap-1 text-xs border-b border-brand-border/20 last:border-0 pb-3 last:pb-0"
                    >
                      <span className="text-brand-primary font-medium tracking-tight">
                        {skill.name}
                      </span>
                      <span className="text-[9px] tracking-wider text-brand-secondary/60">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
