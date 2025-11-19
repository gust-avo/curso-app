import React from 'react';
import { Menu, BookOpen } from 'lucide-react';

/**
 * COMPONENT: Header
 * 
 * Componente de cabeçalho do aplicativo.
 * 
 * @param {Object} props - Propriedades do componente
 * @param {string} props.titulo - Título a ser exibido
 * @param {React.Node} props.children - Conteúdo adicional (filtros, etc)
 */
const Header = ({ titulo = 'Meus Cursos', children }) => {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
      {/* Barra superior */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Menu size={28} className="cursor-pointer hover:opacity-80 transition-opacity" />
          <h1 className="text-2xl font-bold">{titulo}</h1>
        </div>
        <BookOpen size={28} />
      </div>
      
      {/* Conteúdo adicional (filtros, etc) */}
      {children}
    </div>
  );
};

export default Header;