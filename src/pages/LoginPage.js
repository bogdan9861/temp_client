import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authLogin(login, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: "500px" }}>
      <div className="card" style={{ textAlign: "center" }}>
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "linear-gradient(135deg, #007bff, #0d47a1)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              boxShadow: "0 10px 30px rgba(0, 123, 255, 0.3)",
            }}
          >
            <span style={{ fontSize: "40px" }}>🚌</span>
          </div>
          <h2>Добро пожаловать!</h2>
          <p style={{ color: "#6c757d", marginTop: "8px" }}>
            Войдите в свой аккаунт
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <div className="input-icon">
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
                placeholder="Введите ваш логин"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Пароль</label>
            <div className="input-icon">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Введите пароль"
              />
            </div>
          </div>

          {error && <div className="notification error">{error}</div>}

          <button
            type="submit"
            className="btn"
            disabled={loading}
            style={{ width: "100%", marginTop: "16px" }}
          >
            {loading ? (
              <>
                <span className="loading-spinner"></span> Вход...
              </>
            ) : (
              "Войти"
            )}
          </button>
        </form>

        <div
          style={{
            marginTop: "24px",
            paddingTop: "20px",
            borderTop: "1px solid #e9ecef",
          }}
        >
          <Link
            to="/register"
            style={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Еще не зарегистрированы? Создать аккаунт →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
