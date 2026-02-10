import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI / ML",
    skills: ["Large Language Models", "Generative AI", "Agentic AI", "RAG", "Transformers", "Deep Learning", "Machine Learning", "NLP"],
  },
  {
    title: "Frameworks & Tools",
    skills: ["LangGraph", "PyTorch", "TensorFlow", "Spacy", "Pinecone", "Azure OpenAI", "Hugging Face"],
  },
  {
    title: "Engineering",
    skills: ["Python", "FastAPI", "React", "PostgreSQL", "MongoDB", "AWS", "Docker", "MLOps"],
  },
  {
    title: "Data",
    skills: ["NumPy", "Data Science", "ETL Pipelines", "PL/SQL", "Vector Databases"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient-spidey">Skills</span> & Tech Stack
          </h2>
          <div className="h-1 w-20 bg-gradient-spidey mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={item}
              className="glass-card rounded-xl p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-display text-sm font-bold tracking-wider uppercase text-primary mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground border border-border hover:border-secondary/50 hover:text-foreground transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
