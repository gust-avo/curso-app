import React from "react";

const FiltroCategoria = ({ categorias, categoriaAtiva, onCategoriaChange }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categorias.map((categoria) => (
        <button
          key={categoria}
          onClick={() => onCategoriaChange(categoria)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            categoriaAtiva === categoria
              ? "bg-white text-purple-600 shadow-md scale-105"
              : "bg-purple-500 text-white hover:bg-purple-400"
          }`}
          aria-label={`Filtrar por ${categoria}`}
        >
          {categoria}
        </button>
      ))}
    </div>
  );
};

export default FiltroCategoria;
