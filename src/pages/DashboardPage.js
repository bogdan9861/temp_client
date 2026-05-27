import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllApplications, getUserApplications } from "../utils/api";
import ApplicationCard from "../components/ApplicationCard";

const DashboardPage = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await (user?.role === "USER"
        ? getUserApplications()
        : getAllApplications());
      setApplications(data);
    } catch (err) {
      console.error("Ошибка загрузки заявок:", err);
      setMessage("Ошибка загрузки заявок");
    } finally {
      setLoading(false);
    }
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
          Загрузка ваших заявок...
        </p>
      </div>
    );

  return (
    <div className="container">
      <div
        className="card"
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
          borderBottom: "4px solid #007bff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "linear-gradient(135deg, #007bff, #0d47a1)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
            }}
          >
            👤
          </div>
          <div>
            <h2 style={{ marginBottom: "8px" }}>
              Добро пожаловать, {user?.fullName}!
            </h2>
            <p style={{ color: "#6c757d" }}>
              📧 {user?.email} | 📱 {user?.phone}
            </p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "32px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <h2>
            📋 {user?.role === "USER" ? "История заявок" : "Список заявок"}{" "}
          </h2>

          {user?.role === "USER" && (
            <button
              className="btn"
              onClick={() => (window.location.href = "/new-application")}
              style={{
                background: "linear-gradient(135deg, #28a745, #20c997)",
              }}
            >
              + Новая заявка
            </button>
          )}
        </div>

        {applications.length === 0 && (
          <div
            className="card"
            style={{ textAlign: "center", padding: "60px 20px" }}
          >
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>📭</div>
            <h3 style={{ marginBottom: "12px" }}>У вас пока нет заявок</h3>
            {user?.role === "USER" && (
              <>
                {" "}
                <p style={{ color: "#6c757d", marginBottom: "24px" }}>
                  Создайте первую заявку на обучение
                </p>
                <button
                  className="btn"
                  onClick={() => (window.location.href = "/new-application")}
                >
                  Создать заявку
                </button>
              </>
            )}
          </div>
        )}

        <div style={{ display: "grid", gap: "24px" }}>
          {applications.map((app, index) => (
            <ApplicationCard
              user={user}
              app={app}
              index={index}
              setMessage={setMessage}
              loadApplications={loadApplications}
            />
          ))}
        </div>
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

export default DashboardPage;
