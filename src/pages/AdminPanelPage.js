import React, { useState, useEffect } from "react";
import { getAllApplications, updateApplicationStatus } from "../utils/api";

const AdminPanelPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [stats, setStats] = useState({ new: 0, learning: 0, completed: 0 });

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await getAllApplications();
      setApplications(data);

      const statsData = {
        new: data.filter((app) => app.status === "Новая").length,
        learning: data.filter((app) => app.status === "Идет обучение").length,
        completed: data.filter((app) => app.status === "Обучение завершено")
          .length,
      };
      setStats(statsData);
    } catch (err) {
      setMessage("Ошибка загрузки заявок");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const changeStatus = async (appId, newStatus) => {
    try {
      await updateApplicationStatus(appId, newStatus);
      setMessage("✅ Статус успешно обновлен!");
      setTimeout(() => setMessage(""), 3000);
      await loadApplications();
    } catch (err) {
      setMessage("❌ Ошибка обновления статуса");
    }
  };

  const getStatusClass = (status) => {
    if (status === "Новая") return "status-new";
    if (status === "Идет обучение") return "status-learning";
    return "status-completed";
  };

  if (loading)
    return (
      <div
        className="container"
        style={{ textAlign: "center", padding: "60px 20px" }}
      >
        <div
          className="loading-spinner"
          style={{ width: "40px", height: "40px", margin: "0 auto" }}
        ></div>
        <p style={{ marginTop: "20px", color: "#6c757d" }}>
          Загрузка заявок...
        </p>
      </div>
    );

  return (
    <div className="container">
      <div
        className="card"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>👨‍💼</div>
          <h2 style={{ color: "white", marginBottom: "8px" }}>
            Панель администратора
          </h2>
          <p style={{ opacity: 0.9 }}>Управление заявками на обучение</p>
        </div>
      </div>

      {/* Статистика */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "32px",
        }}
      >
        <div className="card" style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: "36px", marginBottom: "8px" }}>🆕</div>
          <div
            style={{ fontSize: "32px", fontWeight: "bold", color: "#6c757d" }}
          >
            {stats.new}
          </div>
          <div style={{ color: "#6c757d", fontSize: "14px" }}>Новые заявки</div>
        </div>
        <div className="card" style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: "36px", marginBottom: "8px" }}>📖</div>
          <div
            style={{ fontSize: "32px", fontWeight: "bold", color: "#007bff" }}
          >
            {stats.learning}
          </div>
          <div style={{ color: "#6c757d", fontSize: "14px" }}>В процессе</div>
        </div>
        <div className="card" style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: "36px", marginBottom: "8px" }}>✅</div>
          <div
            style={{ fontSize: "32px", fontWeight: "bold", color: "#28a745" }}
          >
            {stats.completed}
          </div>
          <div style={{ color: "#6c757d", fontSize: "14px" }}>Завершено</div>
        </div>
      </div>

      <div className="card" style={{ overflowX: "auto" }}>
        <h3 style={{ marginBottom: "20px" }}>📋 Список всех заявок</h3>

        {applications.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <p>Нет заявок для отображения</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>📅 Дата</th>
                <th>👤 Пользователь</th>
                <th>🚍 Транспорт</th>
                <th>📆 Старт</th>
                <th>💳 Оплата</th>
                <th>📊 Статус</th>
                <th>💬 Отзыв</th>
                <th>⚡ Действия</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td>
                    <strong>{app.userName}</strong>
                    <br />
                    <small style={{ color: "#6c757d" }}>{app.userEmail}</small>
                  </td>
                  <td>{app.transportType}</td>
                  <td>{new Date(app.startDate).toLocaleDateString()}</td>
                  <td>{app.paymentMethod}</td>
                  <td>
                    <span
                      className={`status-badge ${getStatusClass(app.status)}`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td style={{ maxWidth: "150px", wordBreak: "break-word" }}>
                    {app.review || (
                      <span style={{ color: "#6c757d", fontStyle: "italic" }}>
                        —
                      </span>
                    )}
                  </td>
                  <td>
                    <select
                      onChange={(e) => changeStatus(app.id, e.target.value)}
                      value={app.status}
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        fontSize: "14px",
                      }}
                    >
                      <option>Новая</option>
                      <option>Идет обучение</option>
                      <option>Обучение завершено</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {message && (
        <div
          className={`notification ${
            message.includes("Ошибка") ? "error" : "success"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default AdminPanelPage;
