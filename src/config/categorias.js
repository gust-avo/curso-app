/**
 * CONFIG: Categorias
 * 
 * Configuração centralizada das categorias disponíveis no sistema.
 */

/**
 * Lista de categorias disponíveis para filtros
 * @type {Array<string>}
 */
export const CATEGORIAS = [
    'Todos',
    'Programação',
    'Design',
    'Marketing'
  ];
  
  /**
   * Mapeamento de cores para cada categoria
   * @type {Object}
   */
  export const CORES_CATEGORIAS = {
    'Programação': {
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-300'
    },
    'Design': {
      bg: 'bg-purple-100',
      text: 'text-purple-700',
      border: 'border-purple-300'
    },
    'Marketing': {
      bg: 'bg-green-100',
      text: 'text-green-700',
      border: 'border-green-300'
    }
  };
  
  /**
   * Níveis de dificuldade disponíveis
   * @type {Array<string>}
   */
  export const NIVEIS = [
    'Iniciante',
    'Intermediário',
    'Avançado'
  ];
  
  /**
   * Configuração de cores para níveis
   * @type {Object}
   */
  export const CORES_NIVEIS = {
    'Iniciante': 'bg-green-100 text-green-700',
    'Intermediário': 'bg-yellow-100 text-yellow-700',
    'Avançado': 'bg-red-100 text-red-700'
  };
  
  export default CATEGORIAS;