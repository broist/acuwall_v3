"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, CarFront, Home, HousePlus, Store, Warehouse } from "lucide-react";

const applications = [
  { icon: CarFront, name: "Garázsok" },
  { icon: Warehouse, name: "Tárolók" },
  { icon: Store, name: "Műhelyek" },
  { icon: Home, name: "Nyaralók" },
  { icon: Building2, name: "Családi házak" },
  { icon: HousePlus, name: "Saját fejlesztések" },
];

export default function Applications() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-spacing bg-primary relative"
      data-testid="applications-section"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            Alkalmazási területek
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="applications-title">
            Fókuszált projektportfólió
          </h2>
          <p className="text-light-gray text-lg max-w-2xl mx-auto">
            Egy technológiára építünk, így a kisebb referenciaprojektektől a lakóépületekig
            ugyanaz a kivitelezési fegyelem érvényesül.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {applications.map((app, index) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/10 rounded-lg p-6 text-center hover:border-accent/30 hover:bg-white/8 transition-all duration-300 cursor-default"
              data-testid={`application-${index}`}
            >
              <app.icon className="mx-auto text-accent mb-3" size={32} />
              <p className="text-white text-sm font-medium">{app.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
