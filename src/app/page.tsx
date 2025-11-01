// src/app/page.tsx
'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="text-center">
      <motion.h2
        className="text-4xl font-bold text-green-800 mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Bem-vindo à Balança na Medida Verde
      </motion.h2>
      <motion.p
        className="text-lg text-gray-700 mb-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Cuidando da sua saúde com a precisão que você merece.
      </motion.p>
      <motion.button
        className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-green-700 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Faça seu Check-in
      </motion.button>
    </div>
  );
}
