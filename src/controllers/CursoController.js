import CursoRepository from '../models/CursoRepository';

/**
 * CONTROLLER: CursoController
 * 
 * Gerencia a lógica de negócio relacionada aos cursos.
 * Faz a ponte entre o Model e a View.
 */

class CursoController {
  constructor() {
    this.repository = new CursoRepository();
  }

  /**
   * Obtém todos os cursos
   * @returns {Array<Curso>} Lista de cursos
   */
  listarCursos() {
    return this.repository.getTodosCursos();
  }

  /**
   * Filtra cursos por categoria
   * @param {string} categoria - Categoria para filtrar
   * @returns {Array<Curso>} Cursos filtrados
   */
  filtrarPorCategoria(categoria) {
    return this.repository.getCursosPorCategoria(categoria);
  }

  /**
   * Busca um curso específico
   * @param {number} id - ID do curso
   * @returns {Curso|null} Curso encontrado
   */
  buscarCursoPorId(id) {
    return this.repository.getCursoPorId(id);
  }

  /**
   * Realiza busca textual nos cursos
   * @param {string} termo - Termo de busca
   * @returns {Array<Curso>} Cursos que correspondem à busca
   */
  pesquisarCursos(termo) {
    if (!termo || termo.trim() === '') {
      return this.listarCursos();
    }
    return this.repository.buscarCursos(termo);
  }

  /**
   * Obtém estatísticas dos cursos
   * @returns {Object} Objeto com estatísticas
   */
  obterEstatisticas() {
    const cursos = this.listarCursos();
    return {
      total: cursos.length,
      mediaAvaliacao: (cursos.reduce((sum, c) => sum + c.avaliacao, 0) / cursos.length).toFixed(1),
      porCategoria: this.contarPorCategoria(),
      porNivel: this.contarPorNivel()
    };
  }

  /**
   * Conta cursos por categoria
   * @private
   * @returns {Object} Objeto com contagem por categoria
   */
  contarPorCategoria() {
    const cursos = this.listarCursos();
    return cursos.reduce((acc, curso) => {
      acc[curso.categoria] = (acc[curso.categoria] || 0) + 1;
      return acc;
    }, {});
  }

  /**
   * Conta cursos por nível
   * @private
   * @returns {Object} Objeto com contagem por nível
   */
  contarPorNivel() {
    const cursos = this.listarCursos();
    return cursos.reduce((acc, curso) => {
      acc[curso.nivel] = (acc[curso.nivel] || 0) + 1;
      return acc;
    }, {});
  }

  /**
   * Obtém cursos recomendados baseado em categoria
   * @param {string} categoriaAtual - Categoria do curso atual
   * @param {number} cursoAtualId - ID do curso atual para excluir
   * @param {number} limite - Número máximo de recomendações
   * @returns {Array<Curso>} Cursos recomendados
   */
  obterRecomendacoes(categoriaAtual, cursoAtualId, limite = 3) {
    return this.repository
      .getCursosPorCategoria(categoriaAtual)
      .filter(curso => curso.id !== cursoAtualId)
      .slice(0, limite);
  }
}

export default CursoController;