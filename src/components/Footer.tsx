"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 px-6 glass">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div><h3 className="text-2xl font-newsreader text-primary font-semibold mb-4">Posada Dorita</h3><p className="text-on-surface-variant">Tu lugar de paz, descanso y entretenimiento en Higuerote.</p></div>
          <div><h4 className="font-semibold text-on-surface mb-4">Navegación</h4><ul className="space-y-2"><li><a href="#nosotros" className="text-on-surface-variant hover:text-primary transition-colors">Nosotros</a></li><li><a href="#habitaciones" className="text-on-surface-variant hover:text-primary transition-colors">Habitaciones</a></li><li><a href="#servicios" className="text-on-surface-variant hover:text-primary transition-colors">Servicios</a></li><li><a href="#ubicacion" className="text-on-surface-variant hover:text-primary transition-colors">Ubicación</a></li></ul></div>
          <div><h4 className="font-semibold text-on-surface mb-4">Contacto</h4><ul className="space-y-2 text-on-surface-variant"><li>+58 212 123 4567</li><li>info@posadadorita.com</li><li>Higuerote, Miranda</li></ul></div>
          <div><h4 className="font-semibold text-on-surface mb-4">Síguenos</h4><div className="flex gap-4"><a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors">f</a><a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors">i</a><a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors">t</a></div></div>
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border-t border-outline/15 pt-8 text-center">
          <p className="text-on-surface-variant text-sm">© 2026 Posada Dorita. Todos los derechos reservados.</p>
        </motion.div>
      </div>
    </footer>
  );
}