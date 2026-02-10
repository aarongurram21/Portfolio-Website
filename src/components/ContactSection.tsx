import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, ExternalLink } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-muted/20">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="text-gradient-spidey">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-spidey mx-auto rounded-full mb-8" />
          <p className="text-muted-foreground mb-10">
            Open to collaborations, freelance work, and exciting AI opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <a
            href="mailto:aarongurram21@gmail.com"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-spidey text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            <Mail size={18} />
            aarongurram21@gmail.com
          </a>
          <a
            href="tel:+916304550660"
            className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors"
          >
            <Phone size={18} />
            +91 6304550660
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { href: "https://github.com/aarongurram21", icon: Github, label: "GitHub" },
            { href: "https://huggingface.co/aarongurram21", icon: ExternalLink, label: "🤗 Hugging Face" },
            { href: "https://www.linkedin.com/in/aaronkgurram/", icon: Linkedin, label: "LinkedIn" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              aria-label={link.label}
            >
              <link.icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Aaron Krishi Gurram. Built with React & Framer Motion.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
