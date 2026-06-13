"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BadgeCheck, CalendarClock, Hammer, Landmark, ListChecks, WalletCards } from "lucide-react";

const advantages = [
  {
    icon: Hammer,
    title: "Teljes generálkivitelezés",
    description: "Alapozás, váz, panel, gépészet, elektromos szerelés és átadás összehangolva.",
  },
  {
    icon: WalletCards,
    title: "Gyorsan árazható scope",
    description: "Fix műszaki tartalomra épülő ajánlati logika, érthető tartalomlistával.",
  },
  {
    icon: CalendarClock,
    title: "Rövid átfutás",
    description: "Előregyártható elemek, tervezhető beszerzés és fázisokra bontott kivitelezés.",
  },
  {
    icon: Landmark,
    title: "Hatósági út tisztázása",
    description: "A méret, rendeltetés és HÉSZ alapján projektindítás előtt kijelöljük az eljárást.",
  },
  {
    icon: ListChecks,
    title: "Átadási protokoll",
    description: "Fotózott készültségi pontok, hibalista és egységes átadás-átvételi dokumentáció.",
  },
  {
    icon: BadgeCheck,
    title: "Felelős koordináció",
    description: "Alvállalkozói csapatok, EHS-felelősség és biztosítási kérdések egy kézben.",
  },
];

export default function Advantages() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-dark-blue relative overflow-hidden"
      data-testid="advantages-section"
    >
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Előnyök
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="advantages-title">
            Miért AcuWall?
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            Az építés akkor működik jól, ha a felelősségi körök, a műszaki tartalom és az ütemezés
            már az első ajánlat előtt tiszták.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
              data-testid={`advantage-card-${index}`}
            >
              <div className="h-full bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/8 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <advantage.icon className="text-accent" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{advantage.title}</h3>
                <p className="text-light-gray leading-relaxed">{advantage.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
