import { useEffect, useState } from "react";
import TarefaItem from "../componentes/TarefaItem";
import Header from "../componentes/Header";
import ModalTarefa from "../componentes/ModalTarefa";
import "../App.css";

const COLUNAS = [
  { id: "afazer", titulo: "A Fazer" },
  { id: "andamento", titulo: "Em Andamento" },
  { id: "concluido", titulo: "Concluído" },
];

function Kanban() {
  const [tarefas, setTarefas] = useState(() => {
    try {
      const salvas = localStorage.getItem("tarefas");
      return salvas ? JSON.parse(salvas) : [];
    } catch {
      return [];
    }
  });

  const [modalAberto, setModalAberto] = useState(false);
  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [colunaAtiva, setColunaAtiva] = useState("afazer");
  const [filtros, setFiltros] = useState({
    afazer: "todas",
    andamento: "todas",
    concluido: "todas",
  });

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    const pendentes = tarefas.filter((tarefa) => tarefa.coluna !== "concluido").length;
    document.title = pendentes > 0 ? `(${pendentes}) TaskFlow` : "TaskFlow";
  }, [tarefas]);

  const salvarTarefa = (dados) => {
    if (dados.id) {
      setTarefas((prev) =>
        prev.map((t) =>
          t.id === dados.id
            ? { ...t, ...dados, coluna: t.coluna, concluida: t.coluna === "concluido" }
            : t
        )
      );
    } else {
      setTarefas((prev) => [
        ...prev,
        { ...dados, id: Date.now(), concluida: dados.coluna === "concluido" },
      ]);
    }
  };

  const abrirModalCriar = (colunaId) => {
    setTarefaEditando(null);
    setColunaAtiva(colunaId);
    setModalAberto(true);
  };

  const abrirModalEditar = (tarefa) => {
    setTarefaEditando(tarefa);
    setColunaAtiva(tarefa.coluna);
    setModalAberto(true);
  };

  const deletarTarefa = (id) => {
    if (!window.confirm("Tem certeza que deseja deletar esta tarefa?")) return;
    setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id));
  };

  const moverTarefa = (id, novaColuna) => {
    setTarefas((prev) =>
      prev.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, coluna: novaColuna, concluida: novaColuna === "concluido" }
          : tarefa
      )
    );
  };

  return (
    <>
      <Header titulo="TaskFlow" subtitulo="Gerencie suas tarefas" tarefas={tarefas} />

      <main className="container">
        <div className="kanban">
          {COLUNAS.map((coluna) => {
            const filtro = filtros[coluna.id];
            const totalColuna = tarefas.filter((t) => t.coluna === coluna.id).length;
            const tarefasDaColuna = tarefas.filter(
              (tarefa) =>
                tarefa.coluna === coluna.id &&
                (filtro === "todas" || tarefa.prioridade === filtro)
            );

            return (
              <div key={coluna.id} className="coluna">
                <div className="kanban-coluna-header">
                  <div className="coluna-titulo">
                    <h2>{coluna.titulo}</h2>
                    <span className="kanban-contador">{totalColuna}</span>
                  </div>
                  <button
                    className="kanban-btn-add"
                    onClick={() => abrirModalCriar(coluna.id)}
                    aria-label={`Adicionar tarefa em ${coluna.titulo}`}
                  >
                    +
                  </button>
                </div>

                <select
                  className="filtro-prioridade"
                  value={filtro}
                  onChange={(e) =>
                    setFiltros((prev) => ({ ...prev, [coluna.id]: e.target.value }))
                  }
                  aria-label={`Filtrar ${coluna.titulo} por prioridade`}
                >
                  <option value="todas">Todas as prioridades</option>
                  <option value="alta">Alta</option>
                  <option value="media">Média</option>
                  <option value="baixa">Baixa</option>
                </select>

                {tarefasDaColuna.length === 0 ? (
                  <p className="mensagem-vazia">Nenhuma tarefa</p>
                ) : (
                  <ul>
                    {tarefasDaColuna.map((tarefa) => (
                      <TarefaItem
                        key={tarefa.id}
                        {...tarefa}
                        onDeletar={deletarTarefa}
                        onEditar={() => abrirModalEditar(tarefa)}
                        onMover={moverTarefa}
                      />
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <ModalTarefa
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
        onSalvar={salvarTarefa}
        tarefa={tarefaEditando}
        coluna={colunaAtiva}
      />

      <footer>
        <p>TaskFlow &copy; 2026 &mdash; Lucas Silva</p>
      </footer>
    </>
  );
}

export default Kanban;
