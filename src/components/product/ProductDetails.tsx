"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const scopeItems = [
  "Alapozás és terep-előkészítés projektigény szerint",
  "Hidegen hajlított acélváz és szendvicspanel rendszer",
  "Elektromos és gépészeti szerelés szerződött csapatokkal",
  "Átadás-átvételi dokumentáció, fotóprotokoll és hibalista",
];

export default function ProductDetails() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-primary relative"
      data-testid="product-details-section"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=85"
                alt="Kivitelezési koordináció építkezésen"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
              Kulcsrakész tartalom
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="product-details-title">
              Nem panelt adunk át, hanem használható épületet.
            </h2>
            <div className="space-y-4 text-light-gray leading-relaxed mb-8">
              <p>
                A szendvicspanel technológia akkor ad valódi előnyt, ha a szerkezet, a szakági
                munkák és az átadás egyetlen koordinált folyamatban fut. Az AcuWall ezért
                generálkivitelezőként vállalja a projektet.
              </p>
              <p>
                Minden ajánlatban pontosan rögzítjük, mi tartozik a kulcsrakész tartalomba,
                milyen készültségi pontokhoz kötődik a fizetés, és milyen dokumentációval történik
                az átadás.
              </p>
            </div>

            <div className="space-y-3">
              {scopeItems.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
