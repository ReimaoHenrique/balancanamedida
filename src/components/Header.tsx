// src/components/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();

  const navLinks = [
    { href: '/triagem', label: 'Triagem' },
    { href: '/consultas', label: 'Consultas' },
    { href: '/prontuarios', label: 'Prontuários' },
    { href: '/farmacia', label: 'Farmácia' },
    { href: '/contato', label: 'Contato' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-green-700/80 backdrop-blur-lg text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link href="/">Balança na Medida Verde</Link>
        </h1>
        <nav>
          <ul className="flex space-x-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`transition-colors hover:text-green-200 ${
                    pathname === link.href ? 'font-bold border-b-2 border-white' : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
