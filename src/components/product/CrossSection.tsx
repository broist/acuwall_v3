"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Cable, ClipboardCheck, Layers3, Shovel } from "lucide-react";

const layers = [
  {
    icon: Shovel,
    title: "Alapozás",
    description: "A telek, talaj és épülettípus alapján előkészített alapozási scope.",
  },
  {
    icon: Layers3,
    title: "Váz + panel",
    description: "Beszállítói acélváz és szendvicspanel rendszer, dokumentált teljesítménnyel.",
  },
  {
    icon: Cable,
    title: "Szakágak",
    description: "Elektromos és gépészeti szerelés ütemezetten, felelősségi határokkal.",
  },
  {
    icon: ClipboardCheck,
    title: "Átadás",
    description: "Fotódokumentáció, hibalista, átadás-átvétel és garanciális folyamat.",
  },
];

export default function CrossSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.15, 0.55], [0.2, 1]);

  return (
    <section
      ref={containerRef}
      className="section-spacing bg-dark-blue relative overflow-hidden"
      data-testid="cross-section-section"
    >
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Rendszerfelépítés
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="cross-section-title">
            A kulcsrakész projekt rétegei
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A technológiai előny önmagában kevés. A teljes projekt akkor kiszámítható,
            ha minden réteghez konkrét felelős és dokumentum tartozik.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            style={{ scaleX: lineScale }}
            className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-accent/50 origin-left"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.12 }}
                className="relative bg-primary/80 border border-white/10 rounded-lg p-6"
                data-testid={`structure-step-${index + 1}`}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent text-white font-bold mb-5">
                  {index + 1}
                </span>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
                  <layer.icon className="text-accent" size={26} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{layer.title}</h3>
                <p className="text-light-gray text-sm leading-relaxed">{layer.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
