/**
 * MODEL: Curso
 * 
 * Representa a entidade Curso do sistema.
 * Contém as propriedades e métodos relacionados aos dados do curso.
 */

class Curso {
    /**
     * Construtor da classe Curso
     * @param {number} id - Identificador único do curso
     * @param {string} titulo - Título do curso
     * @param {string} categoria - Categoria do curso (Programação, Design, etc)
     * @param {string} duracao - Duração total do curso
     * @param {string} nivel - Nível de dificuldade (Iniciante, Intermediário, Avançado)
     * @param {number} avaliacao - Nota média do curso (0-5)
     * @param {string} descricao - Descrição detalhada do curso
     * @param {string} instrutor - Nome do instrutor
     * @param {string} imagem - Emoji ou URL da imagem do curso
     */
    constructor(id, titulo, categoria, duracao, nivel, avaliacao, descricao, instrutor, imagem) {
      this.id = id;
      this.titulo = titulo;
      this.categoria = categoria;
      this.duracao = duracao;
      this.nivel = nivel;
      this.avaliacao = avaliacao;
      this.descricao = descricao;
      this.instrutor = instrutor;
      this.imagem = imagem;
    }
  
    /**
     * Verifica se o curso é de nível iniciante
     * @returns {boolean} True se for iniciante, false caso contrário
     */
    isIniciante() {
      return this.nivel === 'Iniciante';
    }
  
    /**
     * Retorna uma descrição curta do curso
     * @param {number} maxLength - Tamanho máximo da descrição
     * @returns {string} Descrição truncada
     */
    getDescricaoCurta(maxLength = 50) {
      return this.descricao.length > maxLength 
        ? this.descricao.substring(0, maxLength) + '...'
        : this.descricao;
    }
  
    /**
     * Formata a avaliação do curso
     * @returns {string} Avaliação formatada com símbolo
     */
    getAvaliacaoFormatada() {
      return `⭐ ${this.avaliacao.toFixed(1)}`;
    }
  
    /**
     * Retorna representação em JSON do curso
     * @returns {Object} Objeto com dados do curso
     */
    toJSON() {
      return {
        id: this.id,
        titulo: this.titulo,
        categoria: this.categoria,
        duracao: this.duracao,
        nivel: this.nivel,
        avaliacao: this.avaliacao,
        descricao: this.descricao,
        instrutor: this.instrutor,
        imagem: this.imagem
      };
    }
  }
  
  export default Curso;