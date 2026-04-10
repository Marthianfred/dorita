"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary opacity-90" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYzYzR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGh2NGgtNHYzYzR2NGgydi00aDR2LTJoLTR6TTYgMzR2LTRIMHYzdjRoNHY0aDJ2LTRoNHYtMkg2eiBNNiA0VjBIMHY0SDB2Mmg0djRoMnYtNmg0VjRINnptMzAgMzBWMGh2NGgtNHYzYzR2NGgydi00aDR2LTJoLTR6eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[3.5rem] md:text-[5rem] text-white font-newsreader leading-tight mb-6"
        >
          Brisa de Higuerote
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
        >
          Un lugar de paz, descanso y entretenimiento en el corazón de Higuerote
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a
            href="#contacto"
            className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-md hover:opacity-90 transition-opacity shadow-ambient"
          >
            Reservar Ahora
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}