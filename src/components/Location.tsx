"use client";

import { motion } from "framer-motion";

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-4">Ubicación</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">En el corazón de Higuerote, a minutos de las mejores playas</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="rounded-xl overflow-hidden h-[400px] bg-gradient-to-br from-secondary/20 to-tertiary/20 flex items-center justify-center">
          <div className="text-center"><span className="text-6xl mb-4 block">📍</span><p className="text-on-surface-variant text-lg">Mapa de ubicación</p></div>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-center">
            <h3 className="text-xl font-semibold text-on-surface mb-2">Dirección</h3><p className="text-on-surface-variant">Av. Principal, Higuerote<br />Estado Miranda, Venezuela</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-center">
            <h3 className="text-xl font-semibold text-on-surface mb-2">Cómo llegar</h3><p className="text-on-surface-variant">A 45 min de Caracas<br />Vía express Guarenas-Guatire</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="text-center">
            <h3 className="text-xl font-semibold text-on-surface mb-2">Transporte</h3><p className="text-on-surface-variant">Servicio de pickup desde<br />aeropuerto y terminal</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}