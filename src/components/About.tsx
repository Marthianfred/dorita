"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="aspect-[4/5] bg-surface rounded-xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-secondary/20 to-tertiary/20 flex items-center justify-center">
                  <span className="text-on-surface/40 text-lg">Imagen de la Posada</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-xl opacity-20" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-6">
              Nuestra Historia
            </h2>
            <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
              En el corazón de Higuerote, donde la brisa del mar encuentra la calidez de la tierra,
              nació Posada Dorita. Un espacio diseñado para quienes buscan escapar del ritmo
              acelerado de la ciudad y encontrar paz en medio de la naturaleza.
            </p>
            <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
              Con más de 15 años de trayectoria, hemos creado un refugio donde cada detalle
              ha sido pensado para ofrecer una experiencia única de descanso y entretenimiento.
            </p>
            <div className="flex gap-8">
              <div>
                <span className="block text-4xl font-newsreader text-primary font-semibold">15+</span>
                <span className="text-on-surface-variant">Años de historia</span>
              </div>
              <div>
                <span className="block text-4xl font-newsreader text-primary font-semibold">500+</span>
                <span className="text-on-surface-variant">Visitantes anuales</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}