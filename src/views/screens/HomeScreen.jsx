import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { useNavigation } from '../../services/NavigationService';
import CursoController from '../../controllers/CursoController';
import Header from '../components/Header';
import FiltroCategoria from '../components/FiltroCategoria';
import CursoCard from '../components/CursoCard';
import { CATEGORIAS } from '../../config/categorias';

/**
 * SCREEN: HomeScreen
 * 
 * Tela principal que exibe a lista de cursos com filtros.
 */
const HomeScreen = () => {
  const navigation = useNavigation();
  const [cursoController] = useState(() => new CursoController());
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [cursos, setCursos] = useState([]);

  /**
   * Carrega os cursos quando a categoria muda
   */
  useEffect(() => {
    carregarCursos();
  }, [categoriaAtiva]);

  /**
   * Carrega cursos baseado na categoria ativa
   */
  const carregarCursos = () => {
    const cursosFiltrados = cursoController.filtrarPorCategoria(categoriaAtiva);
    setCursos(cursosFiltrados);
  };

  /**
   * Manipula mudança de categoria
   * @param {string} categoria - Nova categoria selecionada
   */
  const handleCategoriaChange = (categoria) => {
    setCategoriaAtiva(categoria);
  };

  /**
   * Navega para tela de detalhes do curso
   * @param {Curso} curso - Curso selecionado
   */
  const handleCursoClick = (curso) => {
    navigation.navigate('Detalhes', { curso });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header com Filtros */}
      <Header titulo="Meus Cursos">
        <FiltroCategoria
          categorias={CATEGORIAS}
          categoriaAtiva={categoriaAtiva}
          onCategoriaChange={handleCategoriaChange}
        />
      </Header>

      {/* Lista de Cursos */}
      <div className="p-4 space-y-4">
        {/* Contador e Filtros */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-700">
            {cursos.length} {cursos.length === 1 ? 'curso disponível' : 'cursos disponíveis'}
          </h2>
          <Filter size={20} className="text-gray-500" />
        </div>

        {/* Cards de Cursos */}
        {cursos.length > 0 ? (
          cursos.map(curso => (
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