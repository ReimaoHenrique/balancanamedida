// src/app/page.tsx
'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />
      <div className="text-center p-8 bg-white rounded-lg shadow-md">
        <motion.h2
          className="text-3xl font-bold text-green-800 mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Pronto para começar?
        </motion.h2>
        <motion.p
          className="text-lg text-gray-700 mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Faça seu check-in para ter acesso a todos os nossos serviços e cuidar da sua saúde.
        </motion.p>
        <Link href="/triagem" passHref>
          <motion.button
            className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-green-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Faça seu Check-in
          </motion.button>
        </Link>
      </div>
      <Testimonials />
    </div>
  );
}
