"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Alapozástól kulcsátadásig",
  "Gépészet és elektromos szerelés",
  "Dokumentált készültségi folyamat",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2200&q=85"
          alt="Könnyűszerkezetes épület kivitelezése"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/65 to-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/30 to-primary/80" />
      </motion.div>

      <div className="absolute inset-0 grid-pattern opacity-25 z-10" />

      <motion.div
        style={{ opacity }}
        className="relative z-20 container-custom pt-24"
      >
        <div className="max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-5"
          >
            Szendvicspanel generálkivitelezés
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight max-w-4xl"
            data-testid="hero-title"
          >
            Könnyűszerkezetes épület kulcsrakészen{" "}
            <span className="block text-accent">egy felelőssel.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-lg md:text-xl text-light-gray max-w-3xl mb-8 leading-relaxed"
            data-testid="hero-subtitle"
          >
            Garázsok, tárolók, nyaralók és lakóházak kivitelezése könnyűszerkezetes
            szendvicspanel technológiával: alapozás, acélváz, panel, gépészet,
            elektromos szerelés és átadás egy kézben.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="grid sm:grid-cols-3 gap-3 max-w-3xl mb-10"
          >
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 border border-white/10 bg-white/5 rounded-lg px-4 py-3"
              >
                <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                <span className="text-white/90 text-sm font-medium">{item}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/ajanlatkeres"
              className="btn-primary inline-flex items-center justify-center gap-2 group"
              data-testid="hero-cta-quote"
            >
              Ajánlatot kérek
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/termek"
              className="btn-secondary inline-flex items-center justify-center gap-2"
              data-testid="hero-cta-product"
            >
              Szolgáltatások
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
