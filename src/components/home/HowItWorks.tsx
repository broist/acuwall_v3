"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, FileText, Ruler, Truck, KeyRound } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Projektadatok",
    description: "Épülettípus, alapterület, helyszín, telekállapot és elvárt készültségi szint.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Műszaki scope",
    description: "Tartalomlista, hatósági út, alapozás, szerkezet, gépészet és elektromos igények.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Ajánlat és szerződés",
    description: "Ütemezett fizetés, felelősségi határok, garancia és átadási feltételek írásban.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Kivitelezés",
    description: "Beszerzés, alapozás, acélváz, panel, szakági munkák és dokumentált készültség.",
  },
  {
    number: "05",
    icon: KeyRound,
    title: "Kulcsátadás",
    description: "Átadás-átvétel, hibalista, fotódokumentáció és garanciális folyamat.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-primary relative overflow-hidden"
      data-testid="how-it-works-section"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Folyamat
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="how-it-works-title">
            Így lesz ötletből átadott épület
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A cél az ismételhető, jól dokumentált kivitelezés: minden döntési pontnak legyen
            gazdája, határideje és írásos nyoma.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative bg-white/5 border border-white/10 rounded-lg p-6"
              data-testid={`step-${index + 1}`}
            >
              <span className="absolute top-4 right-4 text-white/10 text-3xl font-bold">
                {step.number}
              </span>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <step.icon size={26} className="text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-light-gray leading-relaxed text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
