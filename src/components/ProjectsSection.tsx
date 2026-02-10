import { motion } from "framer-motion";
import { Github, ExternalLink, Zap, Database, Bot, Truck } from "lucide-react";

const projects = [
  {
    title: "vAI – Telecom Operations Agent",
    description:
      "Agentic AI system for vManager automating telecom operations across assets, orders, invoices, tickets, and vendors. Interprets NL queries, retrieves enterprise data, and executes multi-step lifecycle actions.",
    tags: ["Agentic RAG", "LangGraph", "Azure OpenAI", "Django", "Enterprise AI"],
    icon: Bot,
    github: "https://github.com/aarongurram21",
    demo: "https://huggingface.co/aarongurram21",
    accent: "primary" as const,
  },
  {
    title: "Energon Shipment Tracker",
    description:
      "Full-scale shipment tracking system built with FastAPI, React, PostgreSQL/MongoDB. Features JWT auth, multi-role dashboards, shipment management, and receiver verification workflows.",
    tags: ["FastAPI", "React", "PostgreSQL", "MongoDB", "Vite"],
    icon: Truck,
    github: "https://github.com/aarongurram21",
    demo: "https://huggingface.co/aarongurram21",
    accent: "secondary" as const,
  },
  {
    title: "RAG Knowledge Retrieval Engine",
    description:
      "Retrieval Augmented Generation pipeline with optimized Pinecone vector DB integrations, structured indexes, and efficient knowledge retrieval for domain-specific Q&A.",
    tags: ["RAG", "Pinecone", "Embeddings", "GPT-4o", "Python"],
    icon: Database,
    github: "https://github.com/aarongurram21",
    demo: "https://huggingface.co/aarongurram21",
    accent: "primary" as const,
  },
  {
    title: "LLM Fine-Tuning Pipeline",
    description:
      "End-to-end pipeline for fine-tuning large language models, improving decision-making accuracy by 20%. Includes automated ETL and AWS-based deployment workflows.",
    tags: ["LLM", "Fine-tuning", "AWS", "ETL", "MLOps"],
    icon: Zap,
    github: "https://github.com/aarongurram21",
    demo: "https://huggingface.co/aarongurram21",
    accent: "secondary" as const,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-2">
            Featured Work
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-spidey">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI-powered systems built for real-world impact — from enterprise telecom agents to production-grade tracking platforms.
          </p>
          <div className="h-1 w-20 bg-gradient-spidey mx-auto rounded-full mt-6" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ y: -4 }}
              className={`glass-card rounded-xl p-6 md:p-8 group hover:border-${project.accent}/40 transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${project.accent === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                  <project.icon size={24} />
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-gradient-spidey transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Links to profiles */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12"
        >
          <a
            href="https://github.com/aarongurram21"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:border-primary/50 hover:glow-red transition-all"
          >
            <Github size={16} />
            View All on GitHub
          </a>
          <a
            href="https://huggingface.co/aarongurram21"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:border-secondary/50 hover:glow-blue transition-all"
          >
            🤗 Hugging Face Demos
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
