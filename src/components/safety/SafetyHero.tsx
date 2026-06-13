"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SafetyHero() {
  return (
    <section
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
      data-testid="safety-hero-section"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=2200&q=85"
          alt="Építési munkaterület munkavédelmi koordinációval"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/30 to-primary/85" />
      </div>

      <div className="absolute inset-0 grid-pattern opacity-20 z-10" />

      <div className="relative z-10 container-custom text-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Jog, engedélyezés, munkavédelem
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="safety-hero-title">
            Megfelelőség a projekt elejétől
          </h1>
          <p className="text-light-gray text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Generálkivitelezőként nem csak az építést koordináljuk. A projektindítás része
            a hatósági út tisztázása, a szerződéses scope, a munkaterület felelősségi rendje,
            valamint az átadás és garancia dokumentált kezelése.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
