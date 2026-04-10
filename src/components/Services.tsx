"use client";

import { motion } from "framer-motion";

const services = [
  { title: "Piscina", description: "Área de relajación con piscina al aire libre", icon: "🏊" },
  { title: "Restaurante", description: "Gastronomía local con productos frescos", icon: "🍽️" },
  { title: "Deportes", description: "Canchas de volleyball y áreas recreativas", icon: "⚽" },
  { title: "Eventos", description: "Espacios para celebraciones y reuniones", icon: "🎉" },
  { title: "Spa", description: "Tratamientos de relajación y bienestar", icon: "💆" },
  { title: "Transporte", description: "Servicio de transporte desde el aeropuerto", icon: "🚗" },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-4">Servicios</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Todo lo que necesitas para una experiencia inolvidable</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="p-8 rounded-xl bg-surface hover:bg-surface-low transition-colors cursor-pointer">
              <span className="text-4xl mb-4 block">{service.icon}</span>
              <h3 className="text-2xl font-newsreader text-on-surface mb-2">{service.title}</h3>
              <p className="text-on-surface-variant">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}