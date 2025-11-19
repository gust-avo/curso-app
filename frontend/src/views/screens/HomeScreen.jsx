import React, { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import { useNavigation } from "../../services/NavigationService";
import api from "../../services/api";
import Header from "../components/Header";
import FiltroCategoria from "../components/FiltroCategoria";
import CursoCard from "../components/CursoCard";

const HomeScreen = () => {
  const navigation = useNavigation();

  const [categorias, setCategorias] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const response = await api.get("/categorias");
        setCategorias(["Todos", ...response.data.map((c) => c.nome)]);
      } catch (error) {
        console.error("Erro ao carregar categorias:", error);
      }
    }

    carregarCategorias();
  }, []);

  useEffect(() => {
    async function carregarCursos() {
      try {
        const response = await api.get("/cursos");
        const data = response.data;

        // Converter os dados do backend para o padrão do frontend
        const cursosAdaptados = data.map((curso) => ({
          id: curso.id,
          titulo: curso.nome,
          descricao: curso.descricao,
          categoria: curso.categoria_nome,
          categoria_nome: curso.categoria_nome,
          instrutor: "Instrutor",
          duracao: "10h",
          avaliacao: 4.5,
          nivel: "Iniciante",
          imagem: "📘",
        }));

        const filtrados =
          categoriaAtiva === "Todos"
            ? cursosAdaptados
            : cursosAdaptados.filter(
                (curso) => curso.categoria === categoriaAtiva
              );

        setCursos(filtrados);
      } catch (error) {
        console.error("Erro ao carregar cursos:", error);
      }
    }

    carregarCursos();
  }, [categoriaAtiva]);

  const handleCategoriaChange = (categoria) => {
    setCategoriaAtiva(categoria);
  };

  const handleCursoClick = (curso) => {
    navigation.navigate("Detalhes", { curso });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <Header titulo="Meus Cursos">
        <FiltroCategoria
          categorias={categorias}
          categoriaAtiva={categoriaAtiva}
          onCategoriaChange={handleCategoriaChange}
        />
      </Header>

      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-700">
            {cursos.length}{" "}
            {cursos.length === 1 ? "curso disponível" : "cursos disponíveis"}
          </h2>
          <Filter size={20} className="text-gray-500" />
        </div>

        {cursos.length > 0 ? (
          cursos.map((curso) => (
            <CursoCard
              key={curso.id}
              curso={curso}
              onClick={() => handleCursoClick(curso)}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum curso encontrado nesta categoria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
