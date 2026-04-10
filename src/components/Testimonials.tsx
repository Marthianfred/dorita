"use client";

import { motion } from "framer-motion";

const testimonials = [
  { name: "María García", text: "Una experiencia increíble. La atención es impecable y el lugar es Paradise.", rating: 5 },
  { name: "Carlos Mendoza", text: "Perfecto para desconectarse. Las habitaciones son amplias y cómodas.", rating: 5 },
  { name: "Ana Rodríguez", text: "Volveremos seguro. El ambiente familiar y los servicios son excelentes.", rating: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-4">Testimonios</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Lo que dicen nuestros visitantes</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="p-8 rounded-xl bg-surface">
              <div className="flex gap-1 mb-4">{[...Array(testimonial.rating)].map((_, i) => (<span key={i} className="text-primary">★</span>))}</div>
              <p className="text-on-surface-variant mb-6 italic">"{testimonial.text}"</p>
              <p className="font-semibold text-on-surface">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}