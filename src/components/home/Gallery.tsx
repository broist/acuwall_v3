"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    alt: "Modern könnyűszerkezetes lakóépület",
    title: "Lakóházak",
    description: "300 m²-ig egyszerű bejelentési iránnyal, rendeltetéstől és HÉSZ-től függően.",
  },
  {
    src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85",
    alt: "Nyaraló épület természetes környezetben",
    title: "Nyaralók",
    description: "Üdülő rendeltetésnél külön hatósági és áfa szempontokkal számolunk.",
  },
  {
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=85",
    alt: "Kisebb épület és tároló",
    title: "Garázsok és tárolók",
    description: "Gyors referencia- és cashflow-építésre alkalmas, alacsonyabb kockázatú projektek.",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    alt: "Építési kivitelezés szervezése",
    title: "Saját fejlesztések",
    description: "Telek, komplett épület, kert és értékesítés vagy bérbeadás meglévő tőkéből.",
  },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-dark-blue relative overflow-hidden"
      data-testid="gallery-section"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Épülettípusok
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="gallery-title">
            Milyen projektekben gondolkodunk?
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            A technológia ugyanaz, a méret és a hatósági út projektenként változik.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden"
              data-testid={`gallery-item-${index}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/35 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-light-gray text-sm leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>
              <div className="absolute inset-0 border border-white/10 group-hover:border-accent/50 rounded-lg transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
