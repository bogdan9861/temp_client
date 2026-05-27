import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  return (
    <div className="container">
      <nav>
        {user && user.role === "ADMIN" && (
          <Link to="/admin">Панель администратора</Link>
        )}
        {user && user.role === "USER" && (
          <>
            <Link to="/dashboard">Личный кабинет</Link>
            <Link to="/new-application">Новая заявка</Link>
          </>
        )}
        {user && (
          <button
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ marginLeft: "auto" }}
          >
            Выйти
          </button>
        )}
      </nav>
      {children}
    </div>
  );
};

export default Layout;
