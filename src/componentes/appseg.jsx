import TarefaItem from "./componentes/TarefaItem";
import Header from "./componentes/Header";
import "./App.css";
import { useState, useEffect } from "react";

// Definição das colunas para dinamizar o render do Kanban
const COLUNAS = [
  { id: "afazer", titulo: "A Fazer" },
  { id: "andamento", titulo: "Em Andamento" },
  { id: "concluido", titulo: "Concluído" },
];

function App() {
  const [texto, setTexto] = useState("");
  const [prioridade, setPrioridade] = useState("media");
  const [cidade, setCidade] = useState("");
  const [cep, setCep] = useState("");
  const [tarefas, setTarefas] = useState(() => {
  const tarefasSalvas = localStorage.getItem("tarefas");

  if (tarefasSalvas) {
    return JSON.parse(tarefasSalvas);
  }

  return [];
});

const [proximaId, setProximaId] = useState(() => {
  const tarefasSalvas = localStorage.getItem("tarefas");

  if (!tarefasSalvas) {
    return 1;
  }

  const tarefas = JSON.parse(tarefasSalvas);

  if (tarefas.length === 0) {
    return 1;
  }

  return Math.max(...tarefas.map((tarefa) => tarefa.id)) + 1;
});

useEffect(() => {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}, [tarefas]);

  const buscarCep = async (valor) => {
  const cepLimpo = valor.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    setCidade("");
    return;
  }

  try {
    const resposta = await fetch(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );

    const dados = await resposta.json();

    if (dados.erro) {
      setCidade("");
      alert("CEP não encontrado.");
      return;
    }

    setCidade(`${dados.localidade} - ${dados.uf}`);
  } catch (erro) {
    console.error("Erro ao consultar CEP:", erro);
    alert("Não foi possível consultar o CEP.");
  }
};

  const adicionarTarefa = (e) => {
    e?.preventDefault(); // Previne reload do formulário
    if (!texto.trim()) return;

    const novaTarefa = {
      id: proximaId,
      texto: texto.trim(),
      concluida: false,
      prioridade,
      coluna: "afazer",
      cep: cep,
      cidade: cidade,
    };

    setTarefas((prev) => [...prev, novaTarefa]);
    setProximaId((prev) => prev + 1);
    setTexto("");
    setCep("");
    setPrioridade("media");
  };

  const deletarTarefa = (id) => {
    setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id));
  };

  // Alterna o status 'concluida' E move automaticamente a coluna
  const alternarConcluida = (id) => {
    setTarefas((prev) =>
      prev.map((tarefa) => {
        if (tarefa.id === id) {
          const seraConcluida = !tarefa.concluida;
          return {
            ...tarefa,
            concluida: seraConcluida,
            // Se virou concluída, move para a coluna 'concluido'.
            // Se desmarcou, retorna para a coluna 'afazer'.
            coluna: seraConcluida ? "concluido" : "afazer",
          };
        }
        return tarefa;
      })
    );
  };

  const moverTarefa = (id, novaColuna) => {
    setTarefas((prev) =>
      prev.map((tarefa) => {
        if (tarefa.id === id) {
          return {
            ...tarefa,
            coluna: novaColuna,
            // Se foi movida manualmente para 'concluido', marca concluida: true.
            // Se foi movida para outra coluna, garante que fica concluida: false.
            concluida: novaColuna === "concluido",
          };
        }
        return tarefa;
      })
    );
  };

  return (
    <>
      <Header
        titulo="TaskFlow"
        subtitulo="Gerencie suas tarefas"
        tarefas={tarefas}
      />

      <main className="container">
        {/* Formulário envelopado */}
        <form id="formulario" onSubmit={adicionarTarefa}>
          <div className="campo-linha">
            <input
              id="input-tarefa"
              type="text"
              placeholder="Nova tarefa..."
              autoComplete="off"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
            <input 
             type="text"
             placeholder="CEP"
             value={cep}
             onChange={ (e) => {
              setCep(e.target.value);
              buscarCep(e.target.value);
             }}
             maxLength={9}
             />

            <select
              id="sel-prioridade"
              value={prioridade}
              onChange={(e) => setPrioridade(e.target.value)}
            >
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Média</option>
              <option value="baixa">🟢 Baixa</option>
            </select>

            <button id="btn-adicionar" type="submit">
              Adicionar
            </button>

          </div>
        </form>

        {/* Quadro Kanban Mapeado */}
        <div className="kanban">
          {COLUNAS.map((coluna) => (
            <div key={coluna.id} className="coluna">
              <h2>{coluna.titulo}</h2>

              {tarefas
                .filter((tarefa) => tarefa.coluna === coluna.id)
                .map((tarefa) => (
                  <TarefaItem
                    key={tarefa.id}
                    id={tarefa.id}
                    texto={tarefa.texto}
                    concluida={tarefa.concluida}
                    prioridade={tarefa.prioridade}
                    coluna={tarefa.coluna}
                    cidade={tarefa.cidade}
                    onDeletar={deletarTarefa}
                    onConcluir={alternarConcluida}
                    onMover={moverTarefa}
                  />
                ))}
            </div>
          ))}
        </div>
      </main>

      <footer>
        <p>TaskFlow &copy; 2026 &mdash; Lucas Silva</p>
      </footer>
    </>
  );
}

export default App;