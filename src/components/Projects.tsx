import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { ExternalLink, Github, FileText } from "lucide-react";

import projectPneumonia from "../assets/project_pneumonia.jpg";
import projectBluetooth from "../assets/project_bluetooth.jpg";
import projectConstruction from "../assets/project_construction.jpg";
import projectPortfolio from "../assets/project_portfolio.jpg";

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".project-reveal-el",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }
  }, [isInView]);

  const projects = [
    {
      title: "Pneumonia Detection using CNN",
      category: "Computer Vision & Medical AI",
      desc: "An advanced Deep Learning system designed to analyze chest X-ray scans and automatically diagnose pneumonia indicators with high accuracy. Restructured diagnostic workflows through neural imaging.",
      image: projectPneumonia,
      techs: ["Python", "TensorFlow", "CNNs", "Keras", "NumPy"],
      demoLink: "#",
      githubLink: "https://github.com/ArunMadhavan04",
      caseStudyLink: "#",
    },
    {
      title: "Bluetooth Chat Application",
      category: "Mobile Connectivity & Peer-to-Peer",
      desc: "A decentralized, secure communication application enabling offline chat capabilities. Establishes close-range device handshake links to transfer messages without reliance on central servers.",
      image: projectBluetooth,
      techs: ["Android", "Kotlin", "Bluetooth SDK", "P2P Net", "SQLite"],
      demoLink: "#",
      githubLink: "https://github.com/ArunMadhavan04",
      caseStudyLink: "#",
    },
    {
      title: "Construction Company Website",
      category: "Digital Web Architecture & Branding",
      desc: "A luxury editorial website built for a premium construction and design agency. Emphasizes modern spatial photography, clean alignments, high lead conversion paths, and technical SEO structure.",
      image: projectConstruction,
      techs: ["React", "Tailwind CSS", "Vite", "SEO Engine", "GSAP"],
      demoLink: "#",
      githubLink: "https://github.com/ArunMadhavan04",
      caseStudyLink: "#",
    },
    {
      title: "Personal Portfolio (Phase 1)",
      category: "Creative Frontend & Motion Design",
      desc: "This responsive luxury digital archive. Developed as an editorial showcase using typography details, smooth transitions, custom cursors, and custom interaction maps.",
      image: projectPortfolio,
      techs: ["React 18", "TypeScript", "Vite", "Tailwind", "Framer Motion", "GSAP"],
      demoLink: "#",
      githubLink: "https://github.com/ArunMadhavan04",
      caseStudyLink: "#",
    },
  ];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-bg relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col mb-16 sm:mb-24">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
            03 / Works
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl text-brand-primary font-normal tracking-tight font-serif italic">
            Featured projects shaping <br className="hidden sm:inline" />
            original digital solutions.
          </h2>
        </div>

        {/* Editorial Project List */}
        <div className="flex flex-col gap-24 sm:gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className="project-reveal-el grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                {/* Visual Thumbnail */}
                <div
                  className={`lg:col-span-7 overflow-hidden relative border border-brand-border group hover:border-brand-accent/30 transition-colors duration-500 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-brand-surface relative z-10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover scale-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/25 to-transparent pointer-events-none" />
                  </div>
                  {/* Subtle decorative gold line */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-brand-accent/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                </div>

                {/* Details Content */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="text-[10px] text-brand-accent font-semibold uppercase tracking-widest mb-3 block">
                    {project.category}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3.5xl text-brand-primary font-normal tracking-tight mb-5 hover:text-brand-accent transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-brand-secondary/80 font-light leading-relaxed mb-6">
                    {project.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techs.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] uppercase tracking-widest text-brand-secondary/60 bg-brand-surface border border-brand-border/40 px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex flex-wrap items-center gap-4">
                    {project.demoLink && project.demoLink !== "#" && (
                      <a
                        href={project.demoLink}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-surface border border-brand-border text-brand-primary text-[10px] uppercase tracking-widest hover:border-brand-accent hover:text-brand-accent transition-colors duration-300"
                      >
                        <ExternalLink size={12} />
                        Live Demo
                      </a>
                    )}
                    {project.githubLink && project.githubLink !== "#" && project.githubLink !== "https://github.com" && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-brand-border text-brand-secondary hover:text-brand-primary text-[10px] uppercase tracking-widest hover:border-brand-accent transition-colors duration-300"
                      >
                        <Github size={12} />
                        GitHub
                      </a>
                    )}
                    {project.caseStudyLink && project.caseStudyLink !== "#" && (
                      <a
                        href={project.caseStudyLink}
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-transparent text-brand-accent hover:text-brand-primary text-[10px] uppercase tracking-widest transition-colors duration-300"
                      >
                        <FileText size={12} />
                        Case Study
                      </a>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
