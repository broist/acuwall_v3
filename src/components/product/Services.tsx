"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cable, ClipboardList, Construction, FileText, HardHat, KeyRound, PackageCheck } from "lucide-react";

const services = [
  {
    icon: ClipboardList,
    title: "Műszaki előkészítés",
    description: "Igényfelmérés, épülettípus, helyszín, hatósági út és tartalomlista.",
  },
  {
    icon: PackageCheck,
    title: "Beszállítói koordináció",
    description: "Szendvicspanel és acélváz ajánlatok, teljesítménynyilatkozatok, ütemezés.",
  },
  {
    icon: Construction,
    title: "Alapozás és szerkezet",
    description: "Terep-előkészítés, alapozási munkák, acélváz és panel szerelés.",
  },
  {
    icon: Cable,
    title: "Szakági munkák",
    description: "Elektromos és gépészeti szerelés ütemezetten, projekt-specifikus scope szerint.",
  },
  {
    icon: HardHat,
    title: "Munkaterület-koordináció",
    description: "Alvállalkozói csapatok, munkavédelmi felelősség és készültségi kontroll.",
  },
  {
    icon: KeyRound,
    title: "Átadás és garancia",
    description: "Átadás-átvételi protokoll, hibalista, dokumentáció és garanciális folyamat.",
  },
  {
    icon: FileText,
    title: "Projekt-dokumentáció",
    description: "Szerződés, DWG/tervek, fotók, anyag- és munkaköltségek rendszerezése.",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-dark-blue relative overflow-hidden"
      data-testid="services-section"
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
            Szolgáltatási kör
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="services-title">
            Amit egyben fogunk össze
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A generálkivitelezés lényege, hogy a megrendelőnek ne külön csapatokat és külön
            felelősségi köröket kelljen menedzselnie.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08 }}
              className="group"
              data-testid={`service-${index}`}
            >
              <div className="h-full bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/8 hover:border-accent/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <service.icon className="text-accent" size={28} />
                </div>
                <h3 className="text-white font-semibold mb-2">{service.title}</h3>
                <p className="text-light-gray text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
