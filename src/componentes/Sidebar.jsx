import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./sidebar.module.css";

function Sidebar() {
  const navigate = useNavigate();
  const [autenticado, setAutenticado] = useState(
    localStorage.getItem("autenticado") === "true"
  );

  useEffect(() => {
    const atualizarLogin = () => {
      setAutenticado(localStorage.getItem("autenticado") === "true");
    };

    window.addEventListener("login", atualizarLogin);
    window.addEventListener("logout", atualizarLogin);
    window.addEventListener("storage", atualizarLogin);

    return () => {
      window.removeEventListener("login", atualizarLogin);
      window.removeEventListener("logout", atualizarLogin);
      window.removeEventListener("storage", atualizarLogin);
    };
  }, []);

  function sair() {
    localStorage.removeItem("autenticado");
    setAutenticado(false);
    window.dispatchEvent(new Event("logout"));
    navigate("/login", { replace: true });
  }

  return (
    <aside className={styles.sidebar}>
      <h1>TaskFlow</h1>
      <nav>
        {autenticado && <Link to="/">Dashboard</Link>}
        <Link to="/sobre">Sobre</Link>
        {!autenticado ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={sair}>Sair</button>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
