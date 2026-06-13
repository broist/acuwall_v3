"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { AlertTriangle, BookOpenCheck, FileText, HardHat, Scale, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Vállalkozási szerződés és kulcsrakész scope",
  },
  {
    icon: Scale,
    title: "Eljárásmentes, egyszerű bejelentés vagy engedély útvonal tisztázása",
  },
  {
    icon: ShieldCheck,
    title: "CE-jelölés, teljesítménynyilatkozat és beszállítói megfelelőség",
  },
  {
    icon: BookOpenCheck,
    title: "Statikai és energetikai követelmények kezelése lakóépületeknél",
  },
  {
    icon: HardHat,
    title: "Munkaterület-koordináció alvállalkozói csapatokkal",
  },
  {
    icon: AlertTriangle,
    title: "Biztosítás, baleseti dokumentáció és garanciális folyamat",
  },
];

export default function SafetyServices() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing relative overflow-hidden"
      data-testid="safety-services-section"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1626885930974-4b69aa21bbf9?auto=format&fit=crop&w=2200&q=85"
          alt="Építési dokumentáció és biztonsági koordináció"
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-primary/95" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-light-gray text-lg leading-relaxed mb-8">
            A gyors kivitelezés csak akkor biztonságos, ha a jogi, műszaki és munkavédelmi
            keretek nem utólag kerülnek elő. Ezeket a projektindításkor rendszerezzük.
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" data-testid="safety-services-title">
            Megfelelőségi munkaterületek
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/8 hover:border-accent/30 transition-all duration-500 backdrop-blur-sm"
              data-testid={`safety-service-${index}`}
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon className="text-accent" size={28} />
              </div>
              <h3 className="text-white font-semibold text-lg">{service.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
