import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo2.svg";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav>
        <Link
          to="/"
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #007bff, #0d47a1)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            display: "block",
            alignItems: "center",
          }}
        >
          <img style={{ width: 30 }} src={logo} /> Пассажирам.РФ
        </Link>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginLeft: "auto",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/"
            style={{
              color: isActive("/") ? "#007bff" : "#6c757d",
              borderBottom: isActive("/") ? "2px solid #007bff" : "none",
            }}
          >
            Главная
          </Link>

          {user && user.role === "ADMIN" && (
            <Link
              to="/admin"
              style={{
                color: isActive("/admin") ? "#007bff" : "#6c757d",
                borderBottom: isActive("/admin") ? "2px solid #007bff" : "none",
              }}
            >
              👨‍💼 Админ-панель
            </Link>
          )}

          {user && user.role === "USER" && (
            <>
              <Link
                to="/dashboard"
                style={{
                  color: isActive("/dashboard") ? "#007bff" : "#6c757d",
                  borderBottom: isActive("/dashboard")
                    ? "2px solid #007bff"
                    : "none",
                }}
              >
                Личный кабинет
              </Link>
              <Link
                to="/new-application"
                style={{
                  color: isActive("/new-application") ? "#007bff" : "#6c757d",
                  borderBottom: isActive("/new-application")
                    ? "2px solid #007bff"
                    : "none",
                }}
              >
                Новая заявка
              </Link>
            </>
          )}

          {!user ? (
            <>
              <Link
                to="/login"
                style={{
                  color: isActive("/login") ? "#007bff" : "#6c757d",
                  borderBottom: isActive("/login")
                    ? "2px solid #007bff"
                    : "none",
                }}
              >
                Вход
              </Link>
              <Link
                to="/register"
                className="btn"
                style={{ padding: "8px 20px", marginLeft: "8px" }}
              >
                Регистрация
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{ padding: "8px 20px" }}
            >
              Выйти
            </button>
          )}
        </div>
      </nav>
      {children}
    </>
  );
};

export default Layout;
