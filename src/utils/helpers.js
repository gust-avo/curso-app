/**
 * UTILS: Helpers
 * 
 * Funções utilitárias para uso geral no aplicativo.
 */

/**
 * Trunca texto com ellipsis
 * @param {string} text - Texto a ser truncado
 * @param {number} maxLength - Comprimento máximo
 * @returns {string} Texto truncado
 */
export const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    return text.length > maxLength 
      ? text.substring(0, maxLength) + '...'
      : text;
  };
  
  /**
   * Formata duração para exibição
   * @param {string} duracao - Duração do curso
   * @returns {string} Duração formatada
   */
  export const formatarDuracao = (duracao) => {
    return duracao.replace('horas', 'h').replace('hora', 'h');
  };
  
  /**
   * Gera uma cor aleatória para avatar
   * @param {string} nome - Nome para gerar cor baseada
   * @returns {string} Classe CSS de cor
   */
  export const getCorAvatar = (nome) => {
    const cores = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500'
    ];
    
    const index = nome.length % cores.length;
    return cores[index];
  };
  
  /**
   * Valida se um email é válido
   * @param {string} email - Email a ser validado
   * @returns {boolean} True se válido
   */
  export const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  
  /**
   * Debounce function para otimizar pesquisas
   * @param {Function} func - Função a ser executada
   * @param {number} wait - Tempo de espera em ms
   * @returns {Function} Função com debounce
   */
  export const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };