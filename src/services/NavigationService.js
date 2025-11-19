import { createContext, useContext } from 'react';

/**
 * SERVICE: NavigationService
 * 
 * Gerencia a navegação entre telas do aplicativo.
 * Implementa um sistema de navegação baseado em Context API.
 */

export const NavigationContext = createContext(null);

/**
 * Hook para acessar funções de navegação
 * @returns {Object} Objeto com métodos de navegação
 * @throws {Error} Se usado fora do NavigationProvider
 */
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation deve ser usado dentro de NavigationProvider');
  }
  return context;
};

/**
 * Hook para acessar parâmetros da rota atual
 * @returns {Object} Objeto com parâmetros da rota
 */
export const useRoute = () => {
  const context = useContext(NavigationContext);
  return { params: context?.params || {} };
};