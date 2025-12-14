import { useState } from "react";
import { Button } from "../ui/button";

type SplashScreenProps = {
  onFinish: () => void;
};

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      title: "Бронирование столов",
      text: "Все что нужно для удобных тяг, в одном месте",
    },
    { title: "Шаг 1", text: "Здесь описание первого шага." },
    { title: "Шаг 2", text: "Здесь описание второго шага." },
  ];

  const nextSlide = () => {
    if (slide < slides.length - 1) {
      setSlide(slide + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col justify-between items-center bg-gradient-to-b from-[#026148] to-[#000] text-white z-50 p-4">
      <div className="w-full flex-grow flex items-end justify-center">
        <h1 className="text-3xl font-bold text-center">
          {slides[slide].title}
        </h1>
      </div>
      <div className="max-w-md w-full space-y-6 text-center mb-8">
        <p className="text-lg">{slides[slide].text}</p>
        <div className="flex gap-4 justify-center">
          <Button
            onClick={onFinish}
            variant="outline"
            className="px-6 py-2 text-lg"
          >
            Пропустить
          </Button>
          <Button
            onClick={nextSlide}
            className="px-6 py-2 text-lg bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
          >
            {slide < slides.length - 1 ? "Далее" : "Завершить"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
