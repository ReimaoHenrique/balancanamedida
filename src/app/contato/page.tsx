// src/app/contato/page.tsx
'use client';

import { motion } from 'framer-motion';

export default function Contato() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">Contato</h2>
      <motion.form
        className="bg-white p-8 rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Nome</label>
          <input type="text" id="name" className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
          <input type="email" id="email" className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Mensagem</label>
          <textarea id="message" rows={4} className="w-full px-3 py-2 border rounded-lg"></textarea>
        </div>
        <div className="text-center">
          <motion.button
            type="submit"
            className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-green-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Enviar
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
}
