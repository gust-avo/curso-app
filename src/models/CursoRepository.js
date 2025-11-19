import Curso from './Curso';

/**
 * REPOSITORY: CursoRepository
 * 
 * Gerencia o acesso e manipulação dos dados de cursos.
 * Simula um banco de dados ou API.
 */

class CursoRepository {
  constructor() {
    // Dados mockados - em produção viria de uma API
    this.cursos = [
      new Curso(
        1,
        'Introdução ao JavaScript',
        'Programação',
        '8 horas',
        'Iniciante',
        4.8,
        'Aprenda os fundamentos do JavaScript do zero. Domine variáveis, funções, arrays e objetos.',
        'Maria Silva',
        '📱'
      ),
      new Curso(
        2,
        'React Native Completo',
        'Programação',
        '12 horas',
        'Intermediário',
        4.9,
        'Desenvolva aplicativos móveis profissionais com React Native para iOS e Android.',
        'João Santos',
        '⚛️'
      ),
      new Curso(
        3,
        'Design UI/UX',
        'Design',
        '10 horas',
        'Iniciante',
        4.7,
        'Crie interfaces atraentes e funcionais. Aprenda princípios de design e usabilidade.',
        'Ana Costa',
        '🎨'
      ),
      new Curso(
        4,
        'Marketing Digital',
        'Marketing',
        '6 horas',
        'Iniciante',
        4.6,
        'Estratégias de marketing para o mundo digital. SEO, redes sociais e anúncios pagos.',
        'Pedro Lima',
        '📊'
      ),
      new Curso(
        5,
        'Node.js Avançado',
        'Programação',
        '15 horas',
        'Avançado',
        4.9,
        'Domine o backend com Node.js. APIs REST, autenticação, banco de dados e deploy.',
        'Carlos Oliveira',
        '🚀'
      ),
      new Curso(
        6,
        'Photoshop para Iniciantes',
        'Design',
        '7 horas',
        'Iniciante',
        4.5,
        'Edição de imagens profissional. Aprenda ferramentas essenciais do Photoshop.',
        'Juliana Ferreira',
        '🖼️'
      ),
      new Curso(
        7,
        'Python para Data Science',
        'Programação',
        '20 horas',
        'Intermediário',
        4.8,
        'Análise de dados com Python. Pandas, NumPy, Matplotlib e Machine Learning básico.',
        'Roberto Alves',
        '🐍'
      ),
      new Curso(
        8,
        'Figma Completo',
        'Design',
        '9 horas',
        'Intermediário',
        4.7,
        'Design de interfaces modernas com Figma. Protótipos, componentes e design systems.',
        'Camila Souza',
        '🎭'
      )
    ];
  }

  /**
   * Retorna todos os cursos disponíveis
   * @returns {Array<Curso>} Array com todos os cursos
   */
  getTodosCursos() {
    return [...this.cursos];
  }

  /**
   * Busca um curso específico por ID
   * @param {number} id - ID do curso
   * @returns {Curso|null} Curso encontrado ou null
   */
  getCursoPorId(id) {
    return this.cursos.find(curso => curso.id === id) || null;
  }

  /**
   * Filtra cursos por categoria
   * @param {string} categoria - Nome da categoria
   * @returns {Array<Curso>} Array de cursos filtrados
   */
  getCursosPorCategoria(categoria) {
    if (categoria === 'Todos') {
      return this.getTodosCursos();
    }
    return this.cursos.filter(curso => curso.categoria === categoria);
  }

  /**
   * Filtra cursos por nível
   * @param {string} nivel - Nível do curso
   * @returns {Array<Curso>} Array de cursos filtrados
   */
  getCursosPorNivel(nivel) {
    return this.cursos.filter(curso => curso.nivel === nivel);
  }

  /**
   * Busca cursos por termo de pesquisa
   * @param {string} termo - Termo a ser pesquisado
   * @returns {Array<Curso>} Array de cursos que contêm o termo
   */
  buscarCursos(termo) {
    const termoLower = termo.toLowerCase();
    return this.cursos.filter(curso => 
      curso.titulo.toLowerCase().includes(termoLower) ||
      curso.descricao.toLowerCase().includes(termoLower) ||
      curso.instrutor.toLowerCase().includes(termoLower)
    );
  }

  /**
   * Retorna cursos mais bem avaliados
   * @param {number} limite - Número máximo de cursos a retornar
   * @returns {Array<Curso>} Array de cursos ordenados por avaliação
   */
  getCursosMaisAvaliados(limite = 5) {
    return [...this.cursos]
      .sort((a, b) => b.avaliacao - a.avaliacao)
      .slice(0, limite);
  }

  /**
   * Retorna o total de cursos
   * @returns {number} Quantidade de cursos
   */
  getTotal() {
    return this.cursos.length;
  }
}

export default CursoRepository;