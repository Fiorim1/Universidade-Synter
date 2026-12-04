
import { useMemo, useState } from "react";

import {
  CONDICOES_PAGAMENTO_SYNTER,
  textoCondicaoPagamento,
} from "../data/condicoesPagamentoSynter.js";

import "../styles/CRMPagamentos.css";

function normalizar(valor = "") {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function moeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function CRMPagamentos({
  pagamento,
  valorNegocio = 0,
  onChange,
}) {
  const [pesquisa, setPesquisa] = useState("");

  const dados = pagamento || {};

  const condicoes = useMemo(() => {
    const busca = normalizar(pesquisa);

    return CONDICOES_PAGAMENTO_SYNTER.filter(
      ([codigo, descricao]) =>
        codigo === dados.codigo ||
        normalizar(`${codigo} ${descricao}`).includes(busca)
    );
  }, [pesquisa, dados.codigo]);

  const condicaoAntiga =
    dados.codigo &&
    !CONDICOES_PAGAMENTO_SYNTER.some(
      ([codigo]) => codigo === dados.codigo
    );

  function selecionarCondicao(codigo) {
    const condicao = CONDICOES_PAGAMENTO_SYNTER.find(
      (item) => item[0] === codigo
    );

    if (!condicao) {
      onChange({
        ...dados,
        codigo: "",
        descricao: "",
        tipo: "",
      });

      return;
    }

    onChange({
      ...dados,
      codigo: condicao[0],
      descricao: condicao[1],
      tipo: condicao[2],
      base: "SIGA/MATA410",
      atualizacao: "22/10/2026",
    });
  }

  return (
    <div className="crmpg-container">

      {/* CABEÇALHO */}

      <div className="crmpg-heading">
        <h3>PAGAMENTOS</h3>

        <p>
          Defina a condição comercial do negócio
          utilizando a tabela oficial da Synter.
        </p>
      </div>

      {/* VALOR DO NEGÓCIO */}

      <div className="crmpg-valor">
        <span>VALOR TOTAL DO NEGÓCIO</span>

        <strong>{moeda(valorNegocio)}</strong>
      </div>

      {/* PESQUISA */}

      <div className="crmpg-fields">

        <label>
          Pesquisar condição de pagamento

          <div className="crmpg-search">

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>

            <input
              type="search"
              placeholder="Pesquisar código ou descrição..."
              value={pesquisa}
              onChange={(e) =>
                setPesquisa(e.target.value)
              }
            />

          </div>
        </label>

        {/* SELETOR */}

        <label>
          Condição de pagamento

          <select
            value={dados.codigo || ""}
            onChange={(e) =>
              selecionarCondicao(e.target.value)
            }
          >
            <option value="">
              Selecione uma condição
            </option>

            {condicaoAntiga && (
              <option value={dados.codigo}>
                {textoCondicaoPagamento(
                  dados.codigo,
                  dados.descricao
                )}
              </option>
            )}

            {condicoes.map(([codigo, descricao]) => (
              <option key={codigo} value={codigo}>
                {textoCondicaoPagamento(
                  codigo,
                  descricao
                )}
              </option>
            ))}
          </select>

          <small className="crmpg-resultados">
            {condicoes.length} condições disponíveis
          </small>

        </label>

      </div>

      {/* CONDIÇÃO SELECIONADA */}

      {dados.codigo ? (
        <div className="crmpg-selecionado">

          <div className="crmpg-card-heading">

            <span className="crmpg-indicador" />

            <h4>CONDIÇÃO SELECIONADA</h4>

            <button
              type="button"
              className="crmpg-remover"
              onClick={() => selecionarCondicao("")}
              aria-label="Remover condição de pagamento"
            >
              ×
            </button>

          </div>

          <div className="crmpg-info-grid">

            <div className="crmpg-info">
              <span>Código SIGA</span>
              <strong>{dados.codigo}</strong>
            </div>

            <div className="crmpg-info">
              <span>Tipo</span>
              <strong>{dados.tipo}</strong>
            </div>

          </div>

          <div className="crmpg-descricao">

            <span>Descrição da condição</span>

            <strong>{dados.descricao}</strong>

          </div>

        </div>
      ) : (
        <div className="crmpg-vazio">
          Nenhuma condição de pagamento selecionada.
        </div>
      )}

      {/* OBSERVAÇÕES */}

      <div className="crmpg-fields">

        <label>
          Observações sobre o pagamento

          <textarea
            rows={5}
            placeholder="Informe condições especiais negociadas com o cliente..."
            value={dados.observacao || ""}
            onChange={(e) =>
              onChange({
                ...dados,
                observacao: e.target.value,
              })
            }
          />

        </label>

      </div>

      {/* INFORMAÇÕES DA BASE */}

      <div className="crmpg-base">

        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 7v1" />
        </svg>

        <div>
          <strong>Base oficial Synter</strong>
          <span>SIGA/MATA410 — 22/10/2026</span>
        </div>

      </div>

      <p className="crmpg-aviso">
        A condição será registrada ao salvar o negócio.
      </p>

    </div>
  );
}
