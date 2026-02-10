import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Gen AI Specialist",
    company: "AppDirect",
    period: "Nov 2025 – Present",
    highlights: [
      "Improved decision-making accuracy by 20% through fine-tuning large-scale LLMs",
      "Automated ETL pipelines for AWS deployment, reducing processing time by 40%",
      "Developed RAG-based generative AI solutions, boosting retrieval efficiency by 25%",
    ],
  },
  {
    role: "AI Engineer",
    company: "Codebees Technologies",
    period: "Mar 2025 – Nov 2025",
    highlights: [
      "Built a Gen AI conversational agent with Azure OpenAI GPT-4o and vector embeddings",
      "Reduced AI response latency from 3–5 min to under 10 seconds with streaming",
      "Achieved 99% uptime with robust error-handling in production environments",
      "Improved user satisfaction by 95% via session-based memory management",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Work <span className="text-gradient-spidey">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-spidey mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-1 w-5 h-5 rounded-full bg-gradient-spidey border-4 border-background" />

                <div className="glass-card rounded-xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-primary flex items-center gap-1.5">
                        <Briefcase size={14} />
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1.5 shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
