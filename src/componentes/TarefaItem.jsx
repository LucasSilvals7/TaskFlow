import styles from "./TarefaItem.module.css";

const TRANSICOES = {
  anterior: { andamento: "afazer", concluido: "andamento" },
  proxima: { afazer: "andamento", andamento: "concluido" },
};

function TarefaItem({
  texto,
  concluida = false,
  prioridade = "media",
  coluna,
  id,
  cidade = "",
  onDeletar,
  onEditar,
  onMover,
}) {
  const classeItem = [
    styles.tarefa,
    concluida && styles.concluida,
    styles[prioridade],
  ].filter(Boolean).join(" ");

  const moverParaAnterior = () => {
    const destino = TRANSICOES.anterior[coluna];
    if (destino) onMover(id, destino);
  };

  const moverParaProxima = () => {
    const destino = TRANSICOES.proxima[coluna];
    if (destino) onMover(id, destino);
  };

  return (
    <li className={classeItem} onDoubleClick={onEditar} title="Duplo clique para editar">
      <span className={styles.textoTarefa}>{texto}</span>

      {cidade && <span className={styles.cidade}>📍 {cidade}</span>}

      <span className={`${styles["badge-prioridade"]} ${styles[`badge-${prioridade}`]}`}>
        {prioridade}
      </span>

      {coluna !== "afazer" && (
        <button className={styles.btnMover} onClick={(e) => { e.stopPropagation(); moverParaAnterior(); }}>
          ←
        </button>
      )}

      {coluna !== "concluido" && (
        <button className={styles.btnMover} onClick={(e) => { e.stopPropagation(); moverParaProxima(); }}>
          →
        </button>
      )}

      <button
        className={styles.btnDeletar}
        onClick={(e) => { e.stopPropagation(); onDeletar?.(id); }}
      >
        X
      </button>
    </li>
  );
}

export default TarefaItem;
