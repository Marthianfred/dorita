"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const rooms = [
  {
    title: "Suite Parental",
    description: "Amplia habitación con vista al jardín y Jacuzzi privado",
    features: ["Cama King", "Jacuzzi", "Balcón", "Aire acondicionado"],
  },
  {
    title: "Habitación Doble",
    description: "Confortable espacio para familias o parejas",
    features: ["2 Camas Queen", "Baño privado", "TV", "Minibar"],
  },
  {
    title: "Cabaña Vista Mar",
    description: "Experiencia única con vista del océano",
    features: ["Cama King", "Terraza", "Hammock", "Barbacoa"],
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="habitaciones" className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-4">
            Nuestras Habitaciones
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Espacios diseñados para tu comfort y relajación
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-xl overflow-hidden cursor-pointer transition-all ${
                activeIndex === index ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <div 
                className={`aspect-[4/3] bg-gradient-to-br ${
                  index % 2 === 0 ? "from-secondary/30 to-tertiary/30" : "from-primary/20 to-surface-low"
                } ${index === 1 ? "" : "rounded-xl"}`}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-on-surface/40">Imagen</span>
                </div>
              </div>
              <div className="p-6 bg-surface">
                <h3 className="text-2xl font-newsreader text-on-surface mb-2">
                  {room.title}
                </h3>
                <p className="text-on-surface-variant mb-4">{room.description}</p>
                <div className="flex flex-wrap gap-2">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-surface-low text-sm text-tertiary rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}