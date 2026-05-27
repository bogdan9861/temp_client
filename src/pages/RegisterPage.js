import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    login: "",
    password: "",
    fullName: "",
    birthDate: "",
    phone: "",
    email: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!/^[a-zA-Z0-9]{6,}$/.test(form.login))
      return "Логин: минимум 8 символов, только латиница и цифры";
    if (form.password.length < 8)
      return "Пароль должен быть не менее 8 символов";
    if (!form.fullName || !form.birthDate || !form.phone || !form.email)
      return "Заполните все поля";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const errMsg = validate();
    if (errMsg) {
      setError(errMsg);
      setLoading(false);
      return;
    }

    try {
      await register({
        ...form,
        birthDate: new Date(form.birthDate).toISOString(),
      });
      setSuccess("Регистрация успешна! Перенаправление...");
      setTimeout(() => navigate("/login"), 2000);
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
              background: "linear-gradient(135deg, #28a745, #20c997)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              boxShadow: "0 10px 30px rgba(40, 167, 69, 0.3)",
            }}
          >
            <span style={{ fontSize: "35px" }}>📝</span>
          </div>
          <h2>Регистрация</h2>
          <p style={{ color: "#6c757d" }}>Создайте новый аккаунт</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин *</label>
            <input
              name="login"
              value={form.login}
              onChange={handleChange}
              required
              placeholder="Только латиница и цифры, мин 6 символов"
            />
          </div>

          <div className="form-group">
            <label>Пароль *</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Минимум 8 символов"
            />
          </div>

          <div className="form-group">
            <label>ФИО *</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              placeholder="Иванов Иван Иванович"
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div className="form-group">
              <label>Дата рождения *</label>
              <input
                name="birthDate"
                type="date"
                value={form.birthDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Телефон *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="+7 (999) 123-45-67"
              />
            </div>
          </div>

          <div className="form-group">
            <label>E-mail *</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="example@mail.com"
            />
          </div>

          {error && <div className="notification error">{error}</div>}
          {success && <div className="notification success">{success}</div>}

          <button
            type="submit"
            className="btn"
            disabled={loading}
            style={{ width: "100%", marginTop: "16px" }}
          >
            {loading ? (
              <>
                <span className="loading-spinner"></span> Регистрация...
              </>
            ) : (
              "Зарегистрироваться"
            )}
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <Link
            to="/login"
            style={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            ← Уже есть аккаунт? Войти
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
