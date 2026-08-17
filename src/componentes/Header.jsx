import styles from "./Header.module.css";

function Header({
  titulo,
  subtitulo = "Informe o subtítulo",
  tarefas = [],
}) {
  const total = tarefas.length;

  const afazer = tarefas.filter(
    (t) => t.coluna === "afazer"
  ).length;

  const andamento = tarefas.filter(
    (t) => t.coluna === "andamento"
  ).length;

  const concluidas = tarefas.filter(
    (t) => t.coluna === "concluido"
  ).length;

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <h1>{titulo}</h1>
          <p>{subtitulo}</p>
        </div>

        <div id="contadores">
          <span id="cont-total">
            {total} tarefas
          </span>

          <span className="separador">·</span>

          <span id="cont-afazer">
            {afazer} a fazer
          </span>

          <span className="separador">·</span>

          <span id="cont-andamento">
            {andamento} andamento
          </span>

          <span className="separador">·</span>

          <span id="cont-concluidas">
            {concluidas} concluídas
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;