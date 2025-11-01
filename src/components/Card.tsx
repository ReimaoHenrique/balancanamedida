// src/components/Card.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface CardProps {
  title: string;
  description: string;
  link: string;
}

const Card = ({ title, description, link }: CardProps) => {
  return (
    <Link href={link} passHref>
      <motion.div
        className="bg-white p-6 rounded-lg shadow-lg cursor-pointer"
        whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
      >
        <h3 className="text-2xl font-bold text-green-800 mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </motion.div>
    </Link>
  );
};

export default Card;
