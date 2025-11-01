// src/components/Header.tsx
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-green-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link href="/">Balança na Medida Verde</Link>
        </h1>
        <nav>
          <ul className="flex space-x-4">
            <li><Link href="/triagem" className="hover:text-green-200">Triagem</Link></li>
            <li><Link href="/consultas" className="hover:text-green-200">Consultas</Link></li>
            <li><Link href="/prontuarios" className="hover:text-green-200">Prontuários</Link></li>
            <li><Link href="/farmacia" className="hover:text-green-200">Farmácia</Link></li>
            <li><Link href="/contato" className="hover:text-green-200">Contato</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
