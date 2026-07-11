import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { Mail, Phone, Linkedin, Github, CheckCircle, MapPin } from "lucide-react";

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  // Contact form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    if (isInView) {
      gsap.fromTo(
        ".contact-reveal-el",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("sending");

    // Construct mailto link with details in the body
    const subject = encodeURIComponent(`Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:arunwebstudio@gmail.com?subject=${subject}&body=${body}`;

    // Open mailto link
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  const socialLinks = [
    { name: "Email", href: "mailto:arunwebstudio@gmail.com", icon: Mail, label: "arunwebstudio@gmail.com" },
    { name: "WhatsApp", href: "https://wa.me/918270346412", icon: Phone, label: "+91 8270346412" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/arun-madhavan-478bab337", icon: Linkedin, label: "linkedin.com/in/arun" },
    { name: "GitHub", href: "https://github.com/ArunMadhavan04", icon: Github, label: "github.com/Arun" },
    { name: "Location", href: "https://maps.google.com/?q=Coimbatore,Tamil+Nadu,India", icon: MapPin, label: "Coimbatore, Tamil Nadu, India", fullWidth: true },
  ];

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 bg-brand-surface relative border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left: Editorial CTA Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="contact-reveal-el">
              <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold mb-3 block">
                06 / Connect
              </span>
              <h2 className="text-4xl sm:text-6xl text-brand-primary font-normal tracking-tight font-serif italic mb-6 leading-[1.1]">
                Let's Build <br />
                Something Amazing <br />
                Together.
              </h2>
              <p className="text-sm text-brand-secondary/80 font-light leading-relaxed max-w-md mb-10">
                Whether you're a startup, a growing business, or an established company looking for a premium website, React development, or digital marketing solutions, I'm here to help bring your ideas to life.
              </p>
            </div>

            {/* Premium Social Links Grid */}
            <div className="contact-reveal-el grid grid-cols-1 sm:grid-cols-2 gap-6">
              {socialLinks.map((link, idx) => {
                const Icon = link.icon;
                const isExternal = link.href.startsWith("http");
                return (
                  <a
                    key={idx}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`flex items-center gap-4 p-4 border border-brand-border hover:border-brand-accent/30 hover:bg-brand-bg/40 transition-all duration-300 ${
                      link.fullWidth ? "col-span-1 sm:col-span-2" : ""
                    }`}
                  >
                    <div className="w-10 h-10 border border-brand-border flex items-center justify-center text-brand-accent">
                      <Icon size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-brand-secondary/40 block">
                        {link.name}
                      </span>
                      <span className="text-xs text-brand-primary font-medium tracking-tight">
                        {link.label}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6 contact-reveal-el">
            <div className="bg-brand-bg border border-brand-border p-8 sm:p-12 relative overflow-hidden">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <CheckCircle size={48} className="text-brand-accent mb-4" />
                  <h3 className="text-2xl font-serif italic text-brand-primary mb-2">
                    Message Dispatched
                  </h3>
                  <p className="text-xs text-brand-secondary/80 max-w-xs font-light">
                    Thank you. I have received your message and will respond within 24 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-name" className="text-[10px] uppercase tracking-widest text-brand-secondary/60">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="bg-brand-surface border border-brand-border px-4 py-3.5 text-xs text-brand-primary placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent transition-colors duration-300 rounded-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-email" className="text-[10px] uppercase tracking-widest text-brand-secondary/60">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="bg-brand-surface border border-brand-border px-4 py-3.5 text-xs text-brand-primary placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent transition-colors duration-300 rounded-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-message" className="text-[10px] uppercase tracking-widest text-brand-secondary/60">
                      Your Inquiry Message
                    </label>
                    <textarea
                      id="form-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project target..."
                      className="bg-brand-surface border border-brand-border px-4 py-3.5 text-xs text-brand-primary placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent transition-colors duration-300 resize-none rounded-none"
                    />
                  </div>

                  {status === "error" && (
                    <span className="text-red-400 text-[10px] uppercase tracking-widest">
                      * Please fill in all fields.
                    </span>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 bg-brand-accent text-brand-bg text-xs uppercase tracking-widest font-semibold hover:bg-brand-primary hover:text-brand-bg transition-all duration-300 disabled:opacity-50"
                  >
                    {status === "sending" ? "Processing Inquiry..." : "Submit Message Request"}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
