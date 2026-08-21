import { useEffect, useState } from "react";
import axios from "axios"; // Importação do axios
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
  const URL_API = "https://6a85b9999c451dc67a6411a9.mockapi.io/tarefas";

  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [colunaAtiva, setColunaAtiva] = useState("afazer");
  const [filtros, setFiltros] = useState({
    afazer: "todas",
    andamento: "todas",
    concluido: "todas",
  });

  // 1. Buscar tarefas da API ao carregar o componente (Semelhante ao buscar CEP)
  useEffect(() => {
    async function carregarTarefas() {
      try {
        setCarregando(true);
        const resposta = await axios.get(URL_API);
        setTarefas(resposta.data);
      } catch (erro) {
        console.error("Erro ao buscar tarefas da API:", erro);
        alert("Não foi possível carregar as tarefas.");
      } finally {
        setCarregando(false);
      }
    }

    carregarTarefas();
  }, []);

  
  useEffect(() => {
    const pendentes = tarefas.filter((tarefa) => tarefa.coluna !== "concluido").length;
    document.title = pendentes > 0 ? `(${pendentes}) TaskFlow` : "TaskFlow";
  }, [tarefas]);

  
  const salvarTarefa = async (dados) => {
    try {
      if (dados.id) {
        
        const tarefaAtualizada = {
          ...dados,
          concluida: dados.coluna === "concluido",
        };

        const resposta = await axios.put(`${URL_API}/${dados.id}`, tarefaAtualizada);

        setTarefas((prev) =>
          prev.map((t) => (t.id === dados.id ? resposta.data : t))
        );
      } else {
        
        const novaTarefa = {
          ...dados,
          coluna: colunaAtiva,
          concluida: colunaAtiva === "concluido",
        };

        const resposta = await axios.post(URL_API, novaTarefa);

        
        setTarefas((prev) => [...prev, resposta.data]);
      }
      setModalAberto(false);
    } catch (erro) {
      console.error("Erro ao salvar tarefa na API:", erro);
      alert("Ocorreu um erro ao salvar a tarefa.");
    }
  };

  
  const deletarTarefa = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar esta tarefa?")) return;

    try {
      await axios.delete(`${URL_API}/${id}`);
      setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id));
    } catch (erro) {
      console.error("Erro ao deletar tarefa:", erro);
      alert("Ocorreu um erro ao deletar a tarefa.");
    }
  };

  
  const moverTarefa = async (id, novaColuna) => {
    const tarefaParaAtualizar = tarefas.find((t) => t.id === id);
    if (!tarefaParaAtualizar) return;

    const dadosAtualizados = {
      ...tarefaParaAtualizar,
      coluna: novaColuna,
      concluida: novaColuna === "concluido",
    };

    try {
      const resposta = await axios.put(`${URL_API}/${id}`, dadosAtualizados);

      setTarefas((prev) =>
        prev.map((tarefa) => (tarefa.id === id ? resposta.data : tarefa))
      );
    } catch (erro) {
      console.error("Erro ao mover tarefa:", erro);
      alert("Não foi possível mover a tarefa.");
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

  return (
    <>
      <Header titulo="TaskFlow" subtitulo="Gerencie suas tarefas" tarefas={tarefas} />

      <main className="container">
        {carregando ? (
          <p className="carregando">Carregando tarefas...</p>
        ) : (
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
        )}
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