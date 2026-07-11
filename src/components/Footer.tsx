import React from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-bg py-16 px-6 border-t border-brand-border select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Brand details */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#"
            className="font-serif italic text-2xl tracking-wider text-brand-primary hover:text-brand-accent transition-colors duration-300 mb-2"
          >
            Arun<span className="text-brand-accent font-sans not-italic">.</span>
          </a>
          <p className="text-[10px] uppercase tracking-widest text-brand-secondary/50 font-light">
            Building Digital Experiences That Build Trust.
          </p>
        </div>

        {/* Navigation / Credits */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-4">
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-brand-secondary/80 hover:text-brand-accent transition-colors duration-300"
          >
            Back To Top
            <ArrowUp size={12} />
          </button>
          
          <p className="text-[10px] text-brand-secondary/30 font-light">
            &copy; {currentYear} Arun. All rights reserved. Designed with extreme attention.
          </p>
        </div>

      </div>
    </footer>
  );
}
