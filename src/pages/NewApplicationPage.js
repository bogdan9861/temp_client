import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createApplication } from "../utils/api";

const NewApplicationPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    vehicleType: "bus",
    startDate: "",
    paymentType: "cash",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.startDate) {
      setError("Пожалуйста, выберите дату начала обучения");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await createApplication({
        ...form,
        userId: user.id,
        userName: user.fullName,
        userEmail: user.email,
        startDate: new Date(form.startDate).toISOString(),
      });
      setSuccess("Заявка успешно отправлена на согласование!");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: "700px" }}>
      <div className="card">
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              width: "70px",
              height: "70px",
              background: "linear-gradient(135deg, #ffc107, #ff9800)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              boxShadow: "0 10px 30px rgba(255, 193, 7, 0.3)",
            }}
          >
            <span style={{ fontSize: "35px" }}>📄</span>
          </div>
          <h2>Новая заявка на обучение</h2>
          <p style={{ color: "#6c757d" }}>
            Заполните форму для записи на курсы
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Вид транспорта</label>
            <select
              value={form.vehicleType}
              onChange={(e) =>
                setForm({ ...form, vehicleType: e.target.value })
              }
              style={{ fontSize: "18px", fontWeight: "bold" }}
            >
              <option value={"bus"}>Автобус</option>
              <option value={"electro_bus"}>Электробус</option>
              <option value={"tram"}>Трамвай</option>
            </select>
            <div
              style={{
                marginTop: "12px",
                padding: "12px",
                background: "#f8f9fa",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: "32px" }}>
                {transportIcons[form.vehicleType]}
              </span>
              <div
                style={{
                  marginTop: "8px",
                  fontWeight: "bold",
                  color: "#007bff",
                }}
              >
                {trasnsportTranslate[form.vehicleType]}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>📅 Предпочтительная дата начала обучения</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              required
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="form-group">
            <label>💳 Способ оплаты</label>
            <select
              value={form.paymentType}
              onChange={(e) =>
                setForm({ ...form, paymentType: e.target.value })
              }
            >
              <option value="cash">💰 Наличные</option>
              <option value="card">💳 Банковская карта</option>
            </select>
          </div>

          {error && <div className="notification error">{error}</div>}
          {success && <div className="notification success">{success}</div>}

          <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/dashboard")}
              style={{ flex: 1 }}
            >
              ← Отмена
            </button>
            <button
              type="submit"
              className="btn"
              disabled={loading}
              style={{ flex: 2 }}
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span> Отправка...
                </>
              ) : (
                "✉️ Отправить заявку"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewApplicationPage;
