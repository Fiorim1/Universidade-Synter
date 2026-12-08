
import { useEffect, useMemo, useState } from "react";
import tabelaPrecosData from "../data/tabelaPrecosData";
import synterImagensMap from "../data/synterImagensMap.json";
import "../styles/CRMProdutos.css";

function normalizar(valor = "") {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function converterPreco(valor) {
  const texto = String(valor ?? "").trim();

  if (!/^R\$\s*[\d.]+(?:,\d{1,2})?$/.test(texto)) {
    return null;
  }

  const numero = Number(
    texto
      .replace("R$", "")
      .replace(/\s/g, "")
      .replace(/\./g, "")
      .replace(",", ".")
  );

  return Number.isFinite(numero) ? numero : null;
}

function moeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function referenciaValida(valor) {
  return ![
    "",
    "—",
    "-",
    "indisponivel",
    "vide abaixo",
  ].includes(normalizar(valor));
}

function montarCatalogo() {
  return tabelaPrecosData.categorias.flatMap((categoria) =>
    categoria.linhas.flatMap((linha, indice) => {
      const colunas = categoria.colunas.map(normalizar);

      const arquivo =
        synterImagensMap[`${categoria.id}:${indice}`];

      const imagem = arquivo
        ? `/synter-produtos/${encodeURIComponent(arquivo)}`
        : null;

      const descricao = linha
        .filter((_, i) =>
          !colunas[i].startsWith("preco") &&
          !colunas[i].startsWith("referencia")
        )
        .filter(Boolean)
        .join(" • ");

      const base = {
        categoria: categoria.titulo,
        categoriaId: categoria.id,
        descricao,
        imagem,
        atualizacao: tabelaPrecosData.atualizacao,
      };

      function criarProduto(ref, preco, tipo, sufixo) {
        const valor = converterPreco(preco);

        if (!referenciaValida(ref) || valor === null) {
          return [];
        }

        return [{
          ...base,
          id: `${categoria.id}:${indice}:${sufixo}`,
          referencia: ref,
          tipo,
          preco: valor,
        }];
      }

      // FECHADURAS DIGITAIS
      if (categoria.id === "digitais") {
        return [
          ...criarProduto(
            linha[2], linha[4],
            "Consumidor final / até 3 peças", "final"
          ),
          ...criarProduto(
            linha[2], linha[5],
            "Revenda / Indústria", "revenda"
          ),
          ...criarProduto(
            linha[2], linha[6],
            "Engenharia", "engenharia"
          ),
        ];
      }

      // FECHADURAS MECÂNICAS
      if (
        categoria.id === "macanetas-inox-304" ||
        categoria.id === "fechaduras-zamak"
      ) {
        return [
          ...criarProduto(
            linha[3], linha[4], "Externa", "externa"
          ),
          ...criarProduto(
            linha[5], linha[6], "Interna", "interna"
          ),
          ...criarProduto(
            linha[7], linha[8], "Banheiro", "banheiro"
          ),
        ];
      }

      // DOBRADIÇAS POR UNIDADE OU CAIXA
      if (categoria.id === "dobradicas-caixas") {
        return [
          ...criarProduto(
            linha[4], linha[6], "Unidade", "unidade"
          ),
          ...criarProduto(
            linha[7],
            linha[10],
            `Caixa com ${linha[9]} peças`,
            "caixa"
          ),
        ];
      }

      // DEMAIS CATEGORIAS
      const indiceRef = colunas.indexOf("referencia");

      const indicePreco = colunas.findIndex(
        (coluna) => coluna.startsWith("preco")
      );

      if (indiceRef < 0 || indicePreco < 0) {
        return [];
      }

      let tipo = "Unidade";

      if (categoria.id.includes("cartela")) {
        tipo = "Cartela";
      }

      if (categoria.id.includes("caixa")) {
        tipo = "Caixa / embalagem";
      }

      return criarProduto(
        linha[indiceRef],
        linha[indicePreco],
        tipo,
        "padrao"
      );
    })
  );
}

const catalogo = montarCatalogo();
const grupos = [
  { id: "todos", nome: "Todos" },
  { id: "digitais", nome: "Digitais" },
  { id: "mecanicos", nome: "Mecânicos" },
  { id: "ferragens", nome: "Ferragens" },
];
function grupoProduto(id) {
  if (id === "digitais") return "digitais";
  if (/fechadura|macaneta/.test(id)) return "mecanicos";
  return "ferragens";
}
function useMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 750px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 750px)");
    const atualizar = () => setMobile(mq.matches);
    atualizar();
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);
  return mobile;
}

export function calcularSubtotal(produto) {
  const quantidade = Math.max(
    0, Number(produto.quantidade) || 0
  );

  const preco = Math.max(
    0, Number(produto.valorUnitario) || 0
  );

  const desconto = Math.min(
    100,
    Math.max(0, Number(produto.desconto) || 0)
  );

  return Math.round(
    quantidade * preco * (1 - desconto / 100) * 100
  ) / 100;
}

export function calcularTotalProdutos(produtos = []) {
  return Math.round(
    produtos.reduce(
      (total, produto) => total + calcularSubtotal(produto),
      0
    ) * 100
  ) / 100;
}

function FotoProduto({ produto }) {
  const [falhou, setFalhou] = useState(false);

  if (!produto.imagem || falhou) {
    return (
      <div className="crmp-sem-imagem">◇</div>
    );
  }

  return (
    <img
      className="crmp-imagem"
      src={produto.imagem}
      alt={produto.referencia}
      loading="lazy"
      onError={() => setFalhou(true)}
    />
  );
}

export default function CRMProdutos({
  produtos = [],
  onChange,
}) {
  const [pesquisa, setPesquisa] = useState("");
  const [categoria, setCategoria] = useState("todos");
  const [tipoPreco, setTipoPreco] = useState("todos");
  const mobile = useMobile();
  const [grupo, setGrupo] = useState("todos");
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const [limite, setLimite] = useState(20);
  const categoriasDisponiveis = tabelaPrecosData.categorias.filter(item =>
    !mobile || grupo === "todos" || grupoProduto(item.id) === grupo
  );
  function limparFiltros() {
    setPesquisa(""); setCategoria("todos"); setGrupo("todos");
    setTipoPreco("todos"); setLimite(20); setMostrarTodos(false);
  }
  useEffect(() => { setCategoria("todos"); setMostrarTodos(false); }, [mobile]);

  const resultados = useMemo(() => {
    const busca = normalizar(pesquisa);

    return catalogo.filter((produto) => {
      const texto = normalizar(
        [
          produto.referencia,
          produto.descricao,
          produto.categoria,
          produto.tipo,
        ].join(" ")
      );

      return (
        (!mobile || grupo === "todos" || grupoProduto(produto.categoriaId) === grupo) &&
        (categoria === "todos" ||
          produto.categoriaId === categoria) &&
        (
          tipoPreco === "todos" ||
          produto.categoriaId !== "digitais" ||
          produto.tipo === tipoPreco
        ) &&
        texto.includes(busca)
      );
    });
  }, [pesquisa, categoria, tipoPreco, grupo, mobile]);

  function adicionar(produto) {
    const existente = produtos.find(
      (item) =>
        item.catalogoId === produto.id &&
        item.referencia === produto.referencia &&
        item.valorTabela === produto.preco
    );

    if (existente) {
      onChange(
        produtos.map((item) =>
          item.id === existente.id
            ? {
                ...item,
                quantidade: Number(item.quantidade || 0) + 1,
              }
            : item
        )
      );
      return;
    }

    onChange([
      ...produtos,
      {
        id: crypto.randomUUID(),
        catalogoId: produto.id,
        referencia: produto.referencia,
        descricao: produto.descricao,
        categoria: produto.categoria,
        tipo: produto.tipo,
        imagem: produto.imagem,
        valorTabela: produto.preco,
        valorUnitario: produto.preco,
        quantidade: 1,
        desconto: 0,
        atualizacaoTabela: produto.atualizacao,
      },
    ]);
  }

  function atualizar(id, campo, valor) {
    const numero = Number(valor);

    let novoValor = valor === ""
      ? ""
      : Math.max(0, Number.isFinite(numero) ? numero : 0);

    if (campo === "desconto" && novoValor !== "") {
      novoValor = Math.min(100, novoValor);
    }

    if (campo === "quantidade" && novoValor !== "") {
      novoValor = Math.floor(novoValor);
    }

    onChange(
      produtos.map((produto) =>
        produto.id === id
          ? { ...produto, [campo]: novoValor }
          : produto
      )
    );
  }

  function remover(id) {
    onChange(
      produtos.filter((produto) => produto.id !== id)
    );
  }

  const total = calcularTotalProdutos(produtos);

  return (
    <div className="crmp-container">

      <div className="crmp-heading">
        <h3>PRODUTOS</h3>
        <p>Selecione produtos da tabela de preços Synter.</p>
      </div>

      <div className="crmp-filtros">
        {mobile && <div className="crmp-tabs" role="group" aria-label="Categoria do produto">
          {grupos.map(item => <button key={item.id} type="button" aria-pressed={grupo === item.id} onClick={() => { setGrupo(item.id); setCategoria("todos"); setMostrarTodos(false); }}>
            {item.nome}
          </button>)}
        </div>}

        <label>
          {mobile ? "Categoria / Linha" : "Categoria"}
          <select
            value={categoria}
            onChange={(e) => {
              setCategoria(e.target.value);
              setLimite(20);
              setMostrarTodos(false);
            }}
          >
            <option value="todos">
              Todas as categorias
            </option>

            {categoriasDisponiveis.map((item) => (
              <option key={item.id} value={item.id}>
                {item.titulo}
              </option>
            ))}
          </select>
        </label>

        <label>
          {mobile ? "Tabela de preços" : "Tipo de preço — digitais"}
          <select
            value={tipoPreco}
            onChange={(e) => {
              setTipoPreco(e.target.value);
              setLimite(20);
              setMostrarTodos(false);
            }}
          >
            <option value="todos">Todos os preços</option>
            <option value="Consumidor final / até 3 peças">
              Consumidor final
            </option>
            <option value="Revenda / Indústria">
              Revenda / Indústria
            </option>
            <option value="Engenharia">
              Engenharia
            </option>
          </select>
        </label>

        <input
          className="crmp-pesquisa"
          aria-label="Pesquisar produto ou referência"
          type="search"
          placeholder="Pesquisar produto ou referência..."
          value={pesquisa}
          onChange={(e) => {
            setPesquisa(e.target.value);
            setLimite(20);
          }}
        />

      </div>

      <div className="crmp-catalogo">

        <div className="crmp-resultados-titulo">
          {mobile ? <><small aria-live="polite">{resultados.length} opções encontradas</small><button type="button" className="crmp-limpar" onClick={limparFiltros}>Limpar filtros</button></> : <><span>CATÁLOGO SYNTER</span><small>{resultados.length} opções</small></>}
        </div>

        {resultados.length === 0 && (
          <p className="crmp-vazio">
            Nenhum produto encontrado.
          </p>
        )}

        <div className="crmp-resultados">
          {resultados.slice(0, mobile ? (mostrarTodos ? resultados.length : 3) : limite).map((produto) => (
            <div
              className="crmp-resultado"
              key={produto.id}
            >
              <FotoProduto produto={produto} />

              <div className="crmp-produto-info">
                <strong>{produto.referencia}</strong>

                <span>{produto.descricao}</span>

                <small>
                  {produto.categoria} · {produto.tipo}
                </small>

                <b>{moeda(produto.preco)}</b>
              </div>

              <button
                type="button"
                className="crmp-adicionar"
                title="Adicionar produto"
                aria-label={`Adicionar ${produto.referencia}`}
                onClick={() => adicionar(produto)}
              >
                +
              </button>
            </div>
          ))}
        </div>

        {resultados.length > (mobile ? 3 : limite) && (
          <button
            type="button"
            className="crmp-ver-mais"
            onClick={() => mobile ? setMostrarTodos(atual => !atual) : setLimite(atual => atual + 20)}
          >
            {mobile ? (mostrarTodos ? "Mostrar apenas 3" : `Ver mais ${resultados.length - 3} produtos`) : "Mostrar mais produtos"}
          </button>
        )}

      </div>

      <div className="crmp-selecionados">

        <div className="crmp-resultados-titulo">
          <span>PRODUTOS DO NEGÓCIO</span>
          <small>{produtos.length} itens</small>
        </div>

        {produtos.length === 0 && (
          <div className="crmp-vazio">
            Nenhum produto adicionado.
          </div>
        )}

        {produtos.map((produto) => (
          <div
            className="crmp-item"
            key={produto.id}
          >

            <div className="crmp-item-header">

              <FotoProduto produto={produto} />

              <div className="crmp-produto-info">
                <strong>{produto.referencia}</strong>
                <span>{produto.descricao}</span>
                <small>{produto.tipo}</small>
              </div>

              <button
                type="button"
                className="crmp-remover"
                aria-label="Remover produto"
                onClick={() => remover(produto.id)}
              >
                ×
              </button>

            </div>

            <div className="crmp-item-tabela">
              Preço de tabela: {moeda(produto.valorTabela)}
            </div>

            <div className="crmp-item-campos">

              <label>
                Quantidade
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={produto.quantidade}
                  onChange={(e) =>
                    atualizar(
                      produto.id,
                      "quantidade",
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                Valor unitário
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={produto.valorUnitario}
                  onChange={(e) =>
                    atualizar(
                      produto.id,
                      "valorUnitario",
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                Desconto (%)
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={produto.desconto}
                  onChange={(e) =>
                    atualizar(
                      produto.id,
                      "desconto",
                      e.target.value
                    )
                  }
                />
              </label>

            </div>

            <div className="crmp-subtotal">
              <span>Subtotal</span>
              <strong>
                {moeda(calcularSubtotal(produto))}
              </strong>
            </div>

          </div>
        ))}

      </div>

      <div className="crmp-total">
        <div>
          <small>VALOR TOTAL DOS PRODUTOS</small>
          <strong>{moeda(total)}</strong>
        </div>
      </div>

      <div className="crmp-atualizacao">
        Tabela atualizada em {tabelaPrecosData.atualizacao}
      </div>

    </div>
  );
}
