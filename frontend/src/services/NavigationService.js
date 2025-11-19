import { createContext, useContext } from "react";

export const NavigationContext = createContext(null);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error(
      "useNavigation deve ser usado dentro de NavigationProvider"
    );
  }
  return context;
};

export const useRoute = () => {
  const context = useContext(NavigationContext);
  return { params: context?.params || {} };
};
