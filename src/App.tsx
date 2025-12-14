import { useState, useEffect } from "react";
import SplashScreen from "./components/splashScreen/SplashScreen";

// Типизация для Telegram WebApp (если не используете @twa-dev/types)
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

// Эмуляция Telegram WebApp для отладки в браузере
if (typeof window.Telegram === "undefined") {
  console.warn("Эмуляция Telegram WebApp включена (для отладки в браузере).");
  window.Telegram = {
    WebApp: {
      expand: () => console.log("Telegram WebApp: expand()"),
      ready: () => console.log("Telegram WebApp: ready()"),
      initDataUnsafe: {
        user: {
          id: 12345, // Пример ID пользователя
        },
      },
    },
  };
}

function App() {
  const [showSplash, setShowSplash] = useState<boolean>(false);

  useEffect(() => {
    // Проверяем, что Telegram WebApp доступен
    if (typeof window.Telegram === "undefined") {
      console.warn(
        "Telegram WebApp API не доступен. Работаем в обычном режиме."
      );
      return;
    }

    // Получаем данные пользователя
    const user = window.Telegram.WebApp.initDataUnsafe?.user;
    if (!user?.id) {
      console.warn("Не удалось получить ID пользователя.");
      return;
    }

    // Проверяем, показывали ли splash этому пользователю
    const splashShown = localStorage.getItem(`tma_splash_shown_${user.id}`);
    if (!splashShown) {
      setShowSplash(true);
      localStorage.setItem(`tma_splash_shown_${user.id}`, "true");
    }
  }, []);

  return (
    <div className="App">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <div className="main-content">
        <h1>dada</h1>
      </div>
    </div>
  );
}

export default App;
