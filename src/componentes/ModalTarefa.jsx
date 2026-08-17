import { useState, useEffect } from "react";
import styles from "./ModalTarefa.module.css";

function ModalTarefa({ aberto, onFechar, onSalvar, tarefa = null, coluna = "afazer" }) {
  const [texto, setTexto] = useState("");
  const [cep, setCep] = useState("");
  const [cidade, setCidade] = useState("");
  const [prioridade, setPrioridade] = useState("media");

  useEffect(() => {
    if (!aberto) return;

    if (tarefa) {
      setTexto(tarefa.texto || "");
      setCep(tarefa.cep || "");
      setCidade(tarefa.cidade || "");
      setPrioridade(tarefa.prioridade || "media");
    } else {
      setTexto("");
      setCep("");
      setCidade("");
      setPrioridade("media");
    }
  }, [tarefa, aberto]);

  useEffect(() => {
    if (!aberto) return undefined;

    const pressionouEsc = (event) => {
      if (event.key === "Escape") onFechar();
    };

    document.addEventListener("keydown", pressionouEsc);
    return () => document.removeEventListener("keydown", pressionouEsc);
  }, [aberto, onFechar]);

  async function consultarCidade(cepDigitado) {
    const cepLimpo = cepDigitado.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      setCidade("");
      return;
    }

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const dados = await resposta.json();
      setCidade(dados.erro ? "" : `${dados.localidade} - ${dados.uf}`);
    } catch (erro) {
      console.error("Erro ao consultar CEP:", erro);
      setCidade("");
    }
  }

  function handleSalvar(e) {
    e.preventDefault();
    if (!texto.trim()) return;

    onSalvar({
      id: tarefa?.id,
      texto: texto.trim(),
      cep,
      cidade,
      prioridade,
      coluna: tarefa?.coluna || coluna,
    });

    onFechar();
  }

  if (!aberto) return null;

  return (
    <div className={styles.overlay} onClick={onFechar}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <h2>{tarefa ? "Editar Tarefa" : "Nova Tarefa"}</h2>

        <form onSubmit={handleSalvar} className={styles.form}>
          <input
            type="text"
            placeholder="Texto da tarefa..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            autoFocus
          />

          <input
            type="text"
            placeholder="CEP (opcional)"
            value={cep}
            onChange={(e) => {
              setCep(e.target.value);
              consultarCidade(e.target.value);
            }}
            maxLength={9}
          />

          {cidade && <p className={styles.cidade}>📍 {cidade}</p>}

          <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
            <option value="alta">🔴 Alta</option>
            <option value="media">🟡 Média</option>
            <option value="baixa">🟢 Baixa</option>
          </select>

          <div className={styles.botoes}>
            <button type="button" onClick={onFechar}>Cancelar</button>
            <button type="submit">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalTarefa;
