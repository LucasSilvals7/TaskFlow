import "./App.css";
// import Saudacao from './Saudacao'
import Header from "./componentes/Header";
import ListaTarefas from "./componentes/ListaTarefas";
import Contador from "./componentes/Contador";
import { useState } from "react";

function App() {

  const [tarefas, setTarefas] = useState([]);
  const [proximaId, setProximaId] = useState(1);
  const [texto, setTexto] = useState("");
  const [prioridade, setPrioridade] = useState("media");

  const adicionarTarefa = () => {
    if(texto.trim() === "") {
      // alert("O campo de tarefa não pode estar vazio!");
      return;
    }
    const novaTarefa = {
      id: proximaId,
      texto: texto,
      concluida: false,
      prioridade: prioridade,
    };
    setTarefas([...tarefas, novaTarefa]);
    setProximaId(proximaId + 1);
    setTexto(""); // Limpa o campo de input após adicionar a tarefa
    setPrioridade("media"); // Reseta a prioridade para o valor padrão
  };

  const deletarTarefa = (id) => {
    const tarefasAtualizadas = tarefas.filter(tarefa => tarefa.id !== id);
    setTarefas(tarefasAtualizadas);
  };

  const alternarConcluida = (id) => {
    const tarefasAtualizadas = tarefas.map(tarefa => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida };
      }
      return tarefa;
    });
    setTarefas(tarefasAtualizadas);
  };

  return (
    <>
      <Contador />  
      <Header titulo="TaskFlow - Teste" subtitulo="Gerencie suas tarefas" />
      <main className="container">
        {/* Formulário de adicionar tarefa */}
        <section id="formulario">
          <div className="campo-linha">
            <input
              id="input-tarefa"
              type="text"
              placeholder="Nova tarefa..."
              required
              autoComplete="off"
              value={texto}
              onChange={e => setTexto(e.target.value)}
            />
            <select id="sel-prioridade" 
              value={prioridade} 
              onChange={e => setPrioridade(e.target.value)}
            >
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Média</option>
              <option value="baixa">🟢 Baixa</option>
            </select>

            <button id="btn-adicionar" type="button" onClick={adicionarTarefa}>
              Adicionar
            </button>
          </div>
        </section>

        {/* Filtros */}
        <section id="controles">
          <div id="filtros">
            <button className="btn-filtro ativo" data-filtro="todas">
              Todas
            </button>
            <button className="btn-filtro" data-filtro="pendentes">
              Pendentes
            </button>
            <button className="btn-filtro" data-filtro="concluidas">
              Concluídas
            </button>
          </div>
        </section>
        {/* Lista de tarefas */}
        <ListaTarefas tarefas={tarefas} onDeletar={deletarTarefa} onConcluir={alternarConcluida} />
      </main>
      <footer>
        <p>
          TaskFlow &copy; 2026 &mdash; Lucas Silva
        </p>
      </footer>
    </>
  );
}

export default App;
