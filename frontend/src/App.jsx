import React, { useState } from "react";
import { NavigationContext } from "./services/NavigationService";
import HomeScreen from "./views/screens/HomeScreen";
import DetalhesScreen from "./views/screens/DetalhesScreen";

function App() {
  const [currentScreen, setCurrentScreen] = useState("Home");
  const [params, setParams] = useState({});
  const [history, setHistory] = useState([{ screen: "Home", params: {} }]);

  const navigate = (screenName, screenParams = {}) => {
    setCurrentScreen(screenName);
    setParams(screenParams);
    setHistory((prev) => [
      ...prev,
      { screen: screenName, params: screenParams },
    ]);
  };

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      const previous = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setCurrentScreen(previous.screen);
      setParams(previous.params);
    }
  };

  const canGoBack = () => {
    return history.length > 1;
  };

  const navigationValue = {
    navigate,
    goBack,
    canGoBack,
    currentScreen,
    params,
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "Home":
        return <HomeScreen />;
      case "Detalhes":
        return <DetalhesScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <NavigationContext.Provider value={navigationValue}>
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen">
        {renderScreen()}
      </div>
    </NavigationContext.Provider>
  );
}

export default App;
