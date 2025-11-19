import React from 'react';
import { Clock, Star } from 'lucide-react';

/**
 * COMPONENT: CursoCard
 * 
 * Componente que exibe as informações de um curso em formato de card.
 * 
 * @param {Object} props - Propriedades do componente
 * @param {Curso} props.curso - Objeto do curso a ser exibido
 * @param {Function} props.onClick - Função chamada ao clicar no card
 */
const CursoCard = ({ curso, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden transform hover:scale-102"
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && onClick()}
      aria-label={`Ver detalhes do curso ${curso.titulo}`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Ícone do Curso */}
          <div className="text-5xl flex-shrink-0" aria-hidden="true">
            {curso.imagem}
          </div>
          
          {/* Informações do Curso */}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-800 mb-1 truncate">
              {curso.titulo}
            </h3>
            <p className="text-sm text-gray-600 mb-3 truncate">
              {curso.instrutor}
            </p>
            
            {/* Metadados */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center gap-1">
                <Clock size={16} aria-hidden="true" />
                <span>{curso.duracao}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star 
                  size={16} 
                  className="fill-yellow-400 text-yellow-400" 
                  aria-hidden="true"
                />
                <span>{curso.avaliacao}</span>
              </div>
            </div>
            
            {/* Badge de Nível */}
            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
              {curso.nivel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CursoCard;