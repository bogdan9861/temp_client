import React, { useState } from "react";
import { createComment, updateApplicationStatus } from "../utils/api";

const ApplicationCard = ({
  user,
  app,
  index,
  setMessage,
  loadApplications,
}) => {
  const [reviewText, setReviewText] = useState("");
  const [status, setStatus] = useState(app.status);
  const [loading, setLoading] = useState(false);

  const trasnsportTranslate = {
    bus: "Автобус",
    electro_bus: "Электро автобус",
    tram: "Трамвай",
  };

  const transportIcons = {
    bus: "🚌",
    electro_bus: "⚡🚌",
    tram: "🚋",
  };

  const statusTranslate = {
    new: "Новый",
    start_education: "В процессе обучения",
    end_education: "Обучение завершено",
  };

  const handleReview = async () => {
    if (!reviewText?.trim()) return;
    try {
      await createComment({
        applicationId: app.id,
        comment: reviewText,
        rating: 5,
      });

      setMessage("Отзыв успешно добавлен!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Ошибка при добавлении отзыва");
    }
  };

  const onChangeStatus = async (id, value) => {
    console.log(value);
    try {
      setLoading(true);
      setStatus(value);
      const response = await updateApplicationStatus(app.id, value);
      console.log(response);
      setMessage("Статус заявки изменён");
      setTimeout(() => {
        setMessage("");
      }, 2000);
    } catch (error) {
      setMessage("Не удалось изменить статус заявки");
      setTimeout(() => {
        setMessage("");
      }, 2000);
    }
  };

  return (
    <div
      key={app.id}
      className="card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <div>
          <div
            className={`status-badge status-${
              app.status === "new"
                ? "new"
                : app.status === "start_education"
                ? "learning"
                : "completed"
            }`}
          >
            {app.status === "new"
              ? "🆕"
              : app.status === "start_education"
              ? "📖"
              : "✅"}{" "}
            {statusTranslate[app.status]}
          </div>
        </div>
        <div style={{ color: "#6c757d", fontSize: "14px" }}>
          📅 {new Date(app.createdAt).toLocaleDateString()}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "12px",
              color: "#6c757d",
              textTransform: "uppercase",
            }}
          >
            Транспорт
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#007bff",
            }}
          >
            {transportIcons[app.vehicle]} {trasnsportTranslate[app.vehicle]}
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: "12px",
              color: "#6c757d",
              textTransform: "uppercase",
            }}
          >
            Дата начала
          </div>
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>
            {new Date(app.startDate).toLocaleDateString("ru-RU")}
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: "12px",
              color: "#6c757d",
              textTransform: "uppercase",
            }}
          >
            Способ оплаты
          </div>
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>
            {app.paymentType}
          </div>
        </div>
      </div>

      {user?.role === "ADMIN" && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#6c757d",
                textTransform: "uppercase",
              }}
            >
              E-mail:
            </span>
            <span style={{ fontSize: "16px", fontWeight: "bold" }}>
              {app?.user?.email}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#6c757d",
                textTransform: "uppercase",
              }}
            >
              ФИО:
            </span>
            <span style={{ fontSize: "16px", fontWeight: "bold" }}>
              {app?.user?.fullName}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#6c757d",
                textTransform: "uppercase",
              }}
            >
              Номер телефона:
            </span>
            <span style={{ fontSize: "16px", fontWeight: "bold" }}>
              {app?.user?.phone}
            </span>
          </div>

          <span style={{ marginBottom: 10, display: "block" }}>
            Изменить статус
          </span>
          <div>
            <select
              onChange={(e) => onChangeStatus(app.id, e.target.value)}
              value={status}
              style={{
                padding: "8px",
                borderRadius: "8px",
                fontSize: "14px",
              }}
            >
              <option value={"new"}>Новая</option>
              <option value={"start_education"}>Идет обучение</option>
              <option value={"end_education"}>Обучение завершено</option>
            </select>
          </div>

          {app.comments?.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <span style={{ marginBottom: 7, display: "block" }}>
                Отзыв пользователя <b>{app.comments?.[0]?.user?.fullName}</b>:
              </span>
              <div
                style={{
                  marginTop: "16px",
                  padding: "16px",
                  background: "#f8f9fa",
                  borderRadius: "12px",
                  borderLeft: "3px solid #007bff",
                }}
              >
                <span>{app.comments?.[0].comment}</span>
              </div>
            </div>
          )}
        </>
      )}

      {app.status === "end_education" && user?.role === "USER" && (
        <div
          style={{
            marginTop: "20px",
            paddingTop: "20px",
            borderTop: "1px solid #e9ecef",
          }}
        >
          <label style={{ marginBottom: "12px" }}>💬 Ваш отзыв</label>
          {app?.comments?.length === 0 ? (
            <>
              <textarea
                rows="3"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Поделитесь впечатлениями о курсе..."
                style={{ marginBottom: "12px" }}
              />
              <button
                className="btn btn-secondary"
                onClick={() => handleReview(app.id)}
              >
                ✍️ Оставить отзыв
              </button>
            </>
          ) : (
            <div
              style={{
                marginTop: "16px",
                padding: "16px",
                background: "#f8f9fa",
                borderRadius: "12px",
                borderLeft: "3px solid #007bff",
              }}
            >
              <span>{app.comments?.[0].comment}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;
