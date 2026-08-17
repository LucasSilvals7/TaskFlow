import TarefaItem from './TarefaItem';

function ListaTarefas({ tarefas, onDeletar, onConcluir, onMover  }) {
  return (
    <section id='lista-section'>
      {/* Mensagem quando nao ha tarefas */}
      {tarefas.length === 0 && (
        <p className='msg-vazia'>
          Nenhuma tarefa cadastrada. Adicione uma acima!
        </p>
      )}
      {/* Lista renderizada dinamicamente */}
      {tarefas.length > 0 && (
        <ul id='lista-tarefas'>
          {tarefas.map(tarefa => (
            <TarefaItem
              key={tarefa.id}
              id={tarefa.id}
              texto={tarefa.texto}
              concluida={tarefa.concluida}
              prioridade={tarefa.prioridade}
              onDeletar={() => onDeletar(tarefa.id)}
              onConcluir={() => onConcluir(tarefa.id)}
              onMover={onMover}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
export default ListaTarefas;
