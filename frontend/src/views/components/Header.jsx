import React from "react";
import { Menu, BookOpen } from "lucide-react";

const Header = ({ titulo = "Meus Cursos", children }) => {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Menu
            size={28}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          />
          <h1 className="text-2xl font-bold">{titulo}</h1>
        </div>
        <BookOpen size={28} />
      </div>

      {children}
    </div>
  );
};

export default Header;
