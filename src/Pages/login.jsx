import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [shake, setShake] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (localStorage.getItem("autenticado") === "true") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  function entrar(e) {
    e.preventDefault();

    if (usuario !== "admin" || senha !== "1234") {
      setErro("Usuário ou senha incorretos.");
      setShake(false);
      requestAnimationFrame(() => setShake(true));
      return;
    }

    localStorage.setItem("autenticado", "true");
    window.dispatchEvent(new Event("login"));

    const destino = location.state?.from || "/";
    navigate(destino, { replace: true });
  }

  return (
    <main className={styles.container}>
      <div
        className={`${styles.card} ${shake ? styles.shake : ""}`}
        onAnimationEnd={() => setShake(false)}
      >
        <h1>Login</h1>
        <form onSubmit={entrar} className={styles.form} noValidate>
          <input
            type="text"
            placeholder="Usuário"
            value={usuario}
            onChange={(e) => {
              setUsuario(e.target.value);
              setErro("");
            }}
            autoFocus
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              setErro("");
            }}
          />
          {erro && <p className={styles.erro}>{erro}</p>}
          <button type="submit" className={styles.btnEntrar}>Entrar</button>
        </form>
      </div>
    </main>
  );
}

export default Login;
