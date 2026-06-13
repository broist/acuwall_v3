"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ProductHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[72vh] flex items-center justify-center overflow-hidden"
      data-testid="product-hero-section"
    >
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=85"
          alt="Szendvicspanel épület generálkivitelezése"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/72 to-primary" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 container-custom text-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Szolgáltatások
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="product-hero-title">
            Kulcsrakész szendvicspanel épületek
          </h1>
          <p className="text-light-gray text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Garázsok, tárolók, nyaralók és lakóházak generálkivitelezése egy kézben:
            műszaki tartalom, beszállítói koordináció, kivitelezés, szakágak és átadás.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
