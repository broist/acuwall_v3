"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 bg-primary relative overflow-hidden"
      data-testid="cta-section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="cta-title">
            Indítsuk el a következő épületet?
          </h2>
          <p className="text-light-gray text-lg mb-10">
            Küldje el a projekt alapadatait, és előkészítjük a műszaki egyeztetéshez szükséges kérdéseket.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ajanlatkeres"
              className="btn-primary inline-flex items-center justify-center gap-2 group"
              data-testid="cta-quote-button"
            >
              Ajánlatot kérek
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+36308305556"
              className="btn-secondary inline-flex items-center justify-center gap-2"
              data-testid="cta-phone-button"
            >
              <Phone size={18} />
              +36 30 830 5556
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
