"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, FileCheck2, Home, Landmark, Ruler, Warehouse } from "lucide-react";

const packages = [
  { icon: Warehouse, label: "Belépő projektek", value: "Garázs, tároló, műhely" },
  { icon: Home, label: "Bővülő projektek", value: "Nyaraló, kisebb lakóépület" },
  { icon: Building2, label: "Lakóházak", value: "Kulcsrakész családi ház" },
  { icon: Landmark, label: "Fejlesztés", value: "Telek + komplett épület" },
];

const checkpoints = [
  {
    icon: Ruler,
    title: "Méret és rendeltetés",
    value: "projektenként",
    note: "A hasznos alapterület, magasság és rendeltetés határozza meg az engedélyezési utat.",
  },
  {
    icon: FileCheck2,
    title: "HÉSZ és hatósági út",
    value: "előzetes tisztázás",
    note: "Eljárásmentes, egyszerű bejelentés vagy építési engedély a helyi szabályok szerint.",
  },
  {
    icon: Landmark,
    title: "Szerződés és garancia",
    value: "írásos scope",
    note: "Ütemezett fizetés, felelősségi határok, késedelem és átadás-átvétel rögzítve.",
  },
];

export default function TechnicalSpecs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-primary relative"
      data-testid="technical-specs-section"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Kiinduló csomagok
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="specs-title">
            Standardizált ajánlati logika
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A pontos ár projektspecifikus, de a döntési pontok és a tartalomlista előre
            rendszerezhetők.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {packages.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-lg p-6 text-center hover:border-accent/30 transition-colors"
              data-testid={`spec-${index}`}
            >
              <item.icon className="mx-auto text-accent mb-4" size={32} />
              <p className="text-light-gray text-sm mb-2">{item.label}</p>
              <p className="text-xl font-bold text-white">{item.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Projektindítási döntési pontok</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {checkpoints.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-8 hover:border-accent/30 transition-all duration-300"
                data-testid={`certification-${index}`}
              >
                <item.icon className="text-accent mb-4" size={28} />
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-2xl font-bold text-accent mb-2">{item.value}</p>
                <p className="text-light-gray text-sm leading-relaxed">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
