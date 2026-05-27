import React from "react";
import HeroSlider from "../components/HeroSlider";

import transportsImage from "../assets/EAzwEGrWsAAT0NS.jpg-large.jpg";

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      {/* Hero Slider */}
      <HeroSlider />

      {/* О компании */}
      <div style={{ marginBottom: "60px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2>О компании «Пассажирам.РФ»</h2>
          <p
            style={{
              fontSize: "18px",
              color: "#6c757d",
              maxWidth: "700px",
              margin: "16px auto 0",
            }}
          >
            Лидер в области профессионального обучения водителей пассажирского
            транспорта
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: "60px", marginBottom: "24px" }}>🏆</div>
            <h3 style={{ marginBottom: "16px", color: "#0d47a1" }}>
              Профессионализм и качество
            </h3>
            <p
              style={{
                lineHeight: "1.8",
                color: "#495057",
                marginBottom: "20px",
              }}
            >
              Портал «Пассажирам.РФ» представляет собой информационную систему
              для записи на курсы обучения водителя пассажирским перевозкам в
              городе. Информационная система предназначена для организации
              процесса очного обучения на курсах по вождению автобуса,
              электробуса, трамвая. Для работы с системой пользователю
              потребуется регистрация.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link
                to={user ? "/new-application" : "/register"}
                className="btn"
              >
                {user ? "Подать заявку" : "Начать обучение"} →
              </Link>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #e3f2fd 0%, #bbdef5 100%)",
              borderRadius: "20px",
              padding: "40px",
              textAlign: "center",
            }}
          >
            <img
              style={{
                maxWidth: 400,
                width: "100%",
                height: 300,
                borderRadius: 10,
              }}
              src={transportsImage}
              alt=""
            />
            <h3 style={{ marginBottom: "16px", color: "#0d47a1" }}>
              Все виды транспорта
            </h3>
            <p style={{ color: "#495057" }}>
              Обучение на автобусы, электробусы и трамваи.
              <br />
              Гибкий график занятий.
              <br />
              Индивидуальный подход к каждому студенту.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "linear-gradient(135deg, #007bff 0%, #0d47a1 100%)",
          borderRadius: "24px",
          padding: "60px 40px",
          textAlign: "center",
          color: "white",
          marginBottom: "40px",
        }}
      >
        <h2 style={{ color: "white", marginBottom: "16px" }}>
          Готовы начать обучение?
        </h2>
        <p style={{ fontSize: "18px", marginBottom: "32px", opacity: 0.95 }}>
          Присоединяйтесь к тысячам успешных выпускников уже сегодня!
        </p>
        <Link
          to={user ? "/new-application" : "/register"}
          className="btn"
          style={{
            background: "white",
            color: "#007bff",
            fontSize: "18px",
            padding: "14px 48px",
          }}
        >
          {user ? "Оставить заявку" : "Записаться на курсы"} →
        </Link>
        {!user && (
          <p style={{ marginTop: "20px", fontSize: "14px", opacity: 0.8 }}>
            Уже есть аккаунт?{" "}
            <Link to="/login" style={{ color: "white", fontWeight: "bold" }}>
              Войти
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
