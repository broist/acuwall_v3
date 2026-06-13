"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building, Briefcase, Home, Warehouse } from "lucide-react";

const projectTypes = [
  { icon: Warehouse, title: "Kisebb tárolók és műhelyek", note: "Méret, magasság és HÉSZ alapján tisztázott eljárás." },
  { icon: Briefcase, title: "Garázsok", note: "Nem automatikusan engedélymentes, ezért előzetes besorolást kérünk." },
  { icon: Home, title: "Nyaralók és lakóházak", note: "Rendeltetés, alapterület és energetikai követelmények szerint." },
  { icon: Building, title: "Saját fejlesztések", note: "Nagyobb tőke-, piaci és értékesítési felelősséggel." },
];

export default function SafetyProjects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-dark-blue relative overflow-hidden"
      data-testid="safety-projects-section"
    >
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="safety-projects-title">
            Más projekt, más kockázati térkép
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A besorolás nem azt dönti el, hogy belevágunk-e, hanem azt, milyen engedélyezési,
            szerződéses és ütemezési keretek között indulhat a munka.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectTypes.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8 text-center hover:border-accent/30 transition-all duration-300"
              data-testid={`safety-project-${index}`}
            >
              <project.icon className="mx-auto text-accent mb-4" size={40} />
              <h3 className="text-white font-semibold mb-3">{project.title}</h3>
              <p className="text-light-gray text-sm leading-relaxed">{project.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
