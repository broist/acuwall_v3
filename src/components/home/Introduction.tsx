"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ClipboardCheck, Factory, KeyRound } from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Egy technológia",
    description: "Szendvicspanel és hidegen hajlított acélváz, sztenderdizálható kivitelben.",
  },
  {
    icon: KeyRound,
    title: "Kulcsrakész átadás",
    description: "Nem csak szerkezet: a gépészeti és elektromos munkák is a projekt részei.",
  },
  {
    icon: ClipboardCheck,
    title: "Kontrollált folyamat",
    description: "Scope, ütemezés, fotóprotokoll és átadási checklist minden projektnél.",
  },
];

export default function Introduction() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-primary relative overflow-hidden"
      data-testid="introduction-section"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
              Bemutatkozás
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight" data-testid="intro-title">
              Egy szerződés, egy felelős, egy kész épület.
            </h2>
            <p className="text-light-gray text-lg leading-relaxed mb-6" data-testid="intro-description">
              Az AcuWall könnyűszerkezetes szendvicspanel épületek generálkivitelezésére fókuszál.
              A cél nem egy részfeladat átadása, hanem egy használható, dokumentáltan elkészült
              épület létrehozása a tervezési egyeztetéstől a kulcsátadásig.
            </p>
            <p className="text-light-gray leading-relaxed mb-10">
              A munkát ismételhető folyamatokra építjük: előre rögzített műszaki tartalom,
              átlátható árkalkuláció, ütemezett kivitelezés és egységes átadás. Ez adja a gyors
              átfutást, a kiszámítható döntéseket és a skálázható minőséget.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/8 transition-all duration-300 group"
                  data-testid={`intro-feature-${index}`}
                >
                  <feature.icon className="text-accent mb-3 group-hover:scale-110 transition-transform" size={24} />
                  <h4 className="text-white font-semibold text-sm mb-1">{feature.title}</h4>
                  <p className="text-light-gray text-xs leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85"
                alt="Generálkivitelezési munkaterület"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 left-6 right-6 bg-primary/95 border border-white/10 backdrop-blur-md px-6 py-4 rounded-lg shadow-xl"
            >
              <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-1">
                Fókusz
              </p>
              <p className="text-white font-semibold">
                Garázsoktól és tárolóktól a nyaralókon át a lakóházakig.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
