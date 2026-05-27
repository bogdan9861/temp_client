import React, { useState, useEffect, useRef } from "react";
import sliderImage_1 from "../assets/5ea09b2e31416396857a41b46232b058.png";
import sliderImage_2 from "../assets/b3ac9a437887fb6a1d5c9.jpg";
import sliderImage_3 from "../assets/e295464686cc17d074cb2f14.jpg";
import sliderImage_4 from "../assets/2-9.jpg";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const timerRef = useRef(null);

  const slides = [
    {
      id: 1,
      title: "Стань профессиональным водителем",
      subtitle: "Автобусов • Электробусов • Трамваев",
      description:
        "Качественное обучение с государственными лицензиями. Опытные инструкторы и современный автопарк.",
      image: sliderImage_1,
      bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      buttonText: "Записаться на курс",
      buttonLink: "/register",
    },
    {
      id: 2,
      title: "Обучение на автобус",
      subtitle: 'Категория "D"',
      description:
        "Полный курс подготовки водителей автобусов. Теория и практика с лучшими инструкторами города.",
      image: sliderImage_2,
      bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      buttonText: "Узнать подробнее",
      buttonLink: "/register",
    },
    {
      id: 3,
      title: "Современные электробусы",
      subtitle: "Экологичный транспорт будущего",
      description:
        "Освойте управление электробусами. Инновационные технологии и экологические стандарты.",
      image: sliderImage_3,
      bgGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      buttonText: "Начать обучение",
      buttonLink: "/register",
    },
    {
      id: 4,
      title: "Вождение трамвая",
      subtitle: "Стабильная работа и достойная зарплата",
      description:
        "Профессиональное обучение вождению трамвая. Трудоустройство после окончания курсов.",
      image: sliderImage_4,
      bgGradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      buttonText: "Записаться сейчас",
      buttonLink: "/register",
    },
  ];

  useEffect(() => {
    clearInterval(timerRef.current);
  }, [currentSlide]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [slides.length, currentSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "24px",
        overflow: "hidden",
        marginBottom: "48px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          position: "relative",
          height: "500px",
          background: slides[currentSlide].bgGradient,
          transition: "all 0.5s ease",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.2) 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 60px",
            flexWrap: "wrap",
            gap: "40px",
          }}
        >
          <div
            style={{
              flex: 1,
              color: "white",
              animation: "fadeInUp 0.6s ease-out",
            }}
          >
            <h1
              style={{
                color: "white",
                fontSize: "48px",
                marginBottom: "16px",
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              {slides[currentSlide].title}
            </h1>
            <h3
              style={{
                color: "rgba(255,255,255,0.95)",
                fontSize: "24px",
                marginBottom: "16px",
                fontWeight: "400",
              }}
            >
              {slides[currentSlide].subtitle}
            </h3>
            <p
              style={{
                fontSize: "18px",
                marginBottom: "32px",
                opacity: 0.9,
                maxWidth: "500px",
              }}
            >
              {slides[currentSlide].description}
            </p>
            <a
              href={slides[currentSlide].buttonLink}
              className="btn"
              style={{
                background: "white",
                color: slides[currentSlide].bgGradient.includes("#667eea")
                  ? "#667eea"
                  : "#007bff",
                fontSize: "18px",
                padding: "14px 36px",
              }}
            >
              {slides[currentSlide].buttonText} →
            </a>
          </div>
          <img
            className="slider_image"
            src={slides[currentSlide].image}
            alt=""
          />
        </div>

        <button
          onClick={prevSlide}
          style={{
            position: "absolute",
            left: "0",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.3)",
            backdropFilter: "blur(10px)",
            border: "none",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            fontSize: "24px",
            cursor: "pointer",
            color: "white",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.5)")
          }
          onMouseLeave={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.3)")
          }
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          style={{
            position: "absolute",
            right: "20px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.3)",
            backdropFilter: "blur(10px)",
            border: "none",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            fontSize: "24px",
            cursor: "pointer",
            color: "white",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.5)")
          }
          onMouseLeave={(e) =>
            (e.target.style.background = "rgba(255,255,255,0.3)")
          }
        >
          ›
        </button>

        <div
          style={{
            position: "absolute",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "12px",
          }}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                border: "none",
                background:
                  currentSlide === index ? "white" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
