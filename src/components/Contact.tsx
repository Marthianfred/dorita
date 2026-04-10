"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ nombre: "", email: "", telefono: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); console.log("Form:", formData); };

  const inputClasses = "w-full bg-transparent border-0 border-b border-outline/20 py-3 text-on-surface placeholder:text-on-surface-variant focus:border-primary transition-colors rounded-none";

  return (
    <section id="contacto" className="py-24 px-6 bg-surface">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-newsreader text-on-surface mb-4">Contacto</h2><p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Estamos listos para atenderte. Escríbenos o llámanos.</p>
        </motion.div>
        <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div><label htmlFor="nombre" className="block text-sm text-on-surface-variant mb-2">Nombre</label><input type="text" id="nombre" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className={inputClasses} placeholder="Tu nombre" /></div>
            <div><label htmlFor="email" className="block text-sm text-on-surface-variant mb-2">Email</label><input type="email" id="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className={inputClasses} placeholder="tu@email.com" /></div>
          </div>
          <div><label htmlFor="telefono" className="block text-sm text-on-surface-variant mb-2">Teléfono</label><input type="tel" id="telefono" value={formData.telefono} onChange={(e) => setFormData({...formData, telefono: e.target.value})} className={inputClasses} placeholder="+58 412 123 4567" /></div>
          <div><label htmlFor="mensaje" className="block text-sm text-on-surface-variant mb-2">Mensaje</label><textarea id="mensaje" rows={5} value={formData.mensaje} onChange={(e) => setFormData({...formData, mensaje: e.target.value})} className={inputClasses} placeholder="¿En qué podemos ayudarte?" /></div>
          <div className="text-center"><button type="submit" className="px-8 py-4 gradient-primary text-white font-semibold rounded-md hover:opacity-90 transition-opacity shadow-ambient">Enviar Mensaje</button></div>
        </motion.form>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-16 text-center">
          <p className="text-on-surface-variant mb-2">O contáctanos directamente:</p><p className="text-on-surface font-semibold">+58 212 123 4567</p><p className="text-on-surface-variant">info@posadadorita.com</p>
        </motion.div>
      </div>
    </section>
  );
}