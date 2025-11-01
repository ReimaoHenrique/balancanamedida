// src/components/Hero.tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative h-[400px] w-full rounded-lg overflow-hidden mb-12">
      <Image
        src="/images/banner.jpg"
        alt="Equipe médica sorrindo"
        layout="fill"
        objectFit="cover"
        className="z-0"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div className="text-center text-white p-4">
          <motion.h2
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Balança na Medida Verde
          </motion.h2>
          <motion.p
            className="text-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Promovendo saúde e bem-estar com cuidado, precisão e um toque de humanidade.
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
