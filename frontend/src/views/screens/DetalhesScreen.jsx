import React from "react";
import { ArrowLeft, Clock, Star, BookOpen, Users, Award } from "lucide-react";
import { useNavigation, useRoute } from "../../services/NavigationService";
import EstatsCard from "../components/EstatsCard";

const DetalhesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { curso } = route.params;

  if (!curso) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Carregando...</p>
      </div>
    );
  }

  const handleVoltar = () => {
    navigation.goBack();
  };

  const handleIniciarCurso = () => {
    alert(`Iniciando curso: ${curso.titulo}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
        <button
          onClick={handleVoltar}
          className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          aria-label="Voltar para tela anterior"
        >
          <ArrowLeft size={24} />
          <span className="font-medium">Voltar</span>
        </button>

        <div className="text-6xl mb-4 text-center" aria-hidden="true">
          {curso.imagem}
        </div>

        <h1 className="text-2xl font-bold text-center mb-2">{curso.titulo}</h1>
        <p className="text-center text-purple-100">por {curso.instrutor}</p>
      </div>

      {/* CONTEÚDO */}
      <div className="p-6">
        {/* TRÊS ESTATÍSTICAS */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <EstatsCard
            icon={<Clock size={24} />}
            label="Duração"
            value={curso.duracao}
            color="text-purple-600"
          />

          <EstatsCard
            icon={<Star size={24} />}
            label="Avaliação"
            value={curso.avaliacao}
            color="text-yellow-500"
          />

          <EstatsCard
            icon={<BookOpen size={24} />}
            label="Nível"
            value={curso.nivel}
            color="text-blue-600"
          />
        </div>

        {/* ALUNOS + CERTIFICADO */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center gap-3">
              <Users className="text-green-600" size={24} />
              <div>
                <p className="text-xs text-gray-600">Alunos</p>
                <p className="font-bold text-gray-800">
                  {curso.alunos || "1.234"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center gap-3">
              <Award className="text-orange-600" size={24} />
              <div>
                <p className="text-xs text-gray-600">Certificado</p>
                <p className="font-bold text-gray-800">
                  {curso.certificado ? "Sim" : "Sim"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SOBRE O CURSO */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            Sobre o Curso
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            {curso.descricao}
          </p>
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium">
            Categoria: {curso.categoria_nome}
          </div>
        </div>

        {/* BOTÃO INICIAR */}
        <button
          onClick={handleIniciarCurso}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-98"
        >
          Iniciar Curso
        </button>
      </div>
    </div>
  );
};

export default DetalhesScreen;
