import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import SplashScreen from "./components/splashScreen/SplashScreen.tsx";

// Типизация для Telegram WebApp
declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        expand: () => void;
        ready: () => void;
        initDataUnsafe?: {
          user?: {
            id: number;
          };
        };
      };
    };
  }
}

// Инициализация Telegram WebApp
function initTelegramWebApp(): boolean {
  if (typeof window.Telegram === "undefined") {
    console.warn("Telegram WebApp API не доступен. Работаем в обычном режиме.");
    return false;
  }
  window.Telegram.WebApp.expand();
  window.Telegram.WebApp.ready();
  return true;
}

// Основной компонент-обёртка
function Root() {
  const isTelegramAvailable = initTelegramWebApp();
  const [showSplash, setShowSplash] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!isTelegramAvailable) return;

    const userId = window.Telegram?.WebApp.initDataUnsafe?.user?.id;
    if (!userId) return;

    const splashShown = localStorage.getItem(`tma_splash_shown_${userId}`);
    if (!splashShown) {
      setShowSplash(true);
      localStorage.setItem(`tma_splash_shown_${userId}`, "true");
    }
  }, [isTelegramAvailable]);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <App />
    </>
  );
}

// Рендер приложения
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

const root = createRoot(rootElement);
root.render(
  <StrictMode>
    <Root />
  </StrictMode>
);
