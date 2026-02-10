import { motion } from "framer-motion";
import { Github, ExternalLink, Linkedin, Download } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-spidey-metallic mb-4">
            AI Engineer & Builder
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-6">
            <span className="text-foreground">Aaron</span>{" "}
            <span className="text-gradient-spidey">Krishi</span>{" "}
            <span className="text-foreground">Gurram</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Gen AI Specialist crafting intelligent systems with LLMs, RAG, and Agentic AI. 
            Turning complexity into simple, powerful solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-spidey text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-red"
          >
            <Download size={18} />
            Download Resume
          </a>
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg border border-border font-semibold text-foreground hover:bg-muted transition-colors"
          >
            View Projects
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex items-center justify-center gap-6 mt-10"
        >
          {[
            { href: "https://github.com/aarongurram21", icon: Github, label: "GitHub" },
            { href: "https://huggingface.co/aarongurram21", icon: ExternalLink, label: "🤗 HF" },
            { href: "https://www.linkedin.com/in/aaronkgurram/", icon: Linkedin, label: "LinkedIn" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <link.icon size={18} className="group-hover:text-primary transition-colors" />
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
